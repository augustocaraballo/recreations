#!/usr/bin/env bash
# Turns a screen recording of a piece into the site's MP4 and poster.
#   npm run encode <recording.mov> <id> [--lang en] [--hold-start <s>] [--end <s>] [--cut <a>-<b>]… [--speed <f>] [--full [--crop <px>]]
#     --hold-start <s>  shows the first frame for <s> extra seconds at the start
#     --end <s>         cuts the recording at <s> seconds (of the recording, before the hold)
#     --cut <a>-<b>     removes seconds <a> to <b> of the recording and joins what is left;
#                       repeatable. Times are the recording's, like --end.
#     --speed <f>       plays the take <f> times faster: from the start to the recording's
#                       last frame (the last change on screen, cursor included). The still
#                       after it (up to --end) and --hold-start keep their length. Up to 1.4;
#                       takes with a drag, a lower factor.
#     --full            for recordings of real apps (Figma, Claude desktop), not of a piece:
#                       keeps the whole screen, with no frame to find, and takes the output
#                       height from the recording (3024 × 1724 gives 1600 × 912). The piece
#                       needs no folder in src/pieces/. Same color curve as the rest.
#     --crop <px>       only with --full: trims <px> recording pixels from each of the four
#                       sides, to leave out the window's rounded corners and the desktop
#                       behind them (12 for a macOS window at 2x, radius ~40 px). The
#                       output keeps 1600 wide; the height follows the cropped proportion.
# Finds the frame (the #2A5263 field on the white page of ?rec=1) in the first frame of
# the recording, crops to it, corrects the color of macOS recordings, scales to 1600 px
# wide and encodes with the site's specs: H.264, 30 fps, no audio, yuv420p, faststart,
# ≤ 150 KB/s and ≤ 6 MB. The poster is the last frame, as a PNG.
set -euo pipefail

# Homebrew's ffmpeg is not on the PATH of every shell.
[ -d /opt/homebrew/bin ] && PATH="/opt/homebrew/bin:$PATH"

# macOS darkens screen recordings (#2A5263 arrives as #224554) and no standard color
# conversion undoes it. This curve, one per channel, takes the measured values of known
# tokens back to the tokens. It holds for Augusto's display and color profile; if either
# changes, recalculate it with scripts/calibrate.ts (see docs/ARCHITECTURE.md).
CURVES="r='0.0000/0.0000 0.0745/0.0941 0.1020/0.1333 0.1333/0.1647 0.1882/0.2235 0.2706/0.3176 0.8471/0.8627 0.9843/1.0000 1.0000/1.0000':g='0.0000/0.0000 0.1020/0.1412 0.1882/0.2353 0.2706/0.3255 0.4392/0.4902 0.8667/0.8745 0.9843/1.0000 1.0000/1.0000':b='0.0000/0.0000 0.1294/0.1961 0.2353/0.2980 0.3294/0.3941 0.6784/0.7216 0.9059/0.9333 0.9843/1.0000 1.0000/1.0000'"

usage() {
  echo "Usage: npm run encode <recording.mov> <id> [--lang en] [--hold-start <s>] [--end <s>] [--cut <a>-<b>]… [--speed <f>] [--full [--crop <px>]]" >&2
  exit 1
}

input="${1:-}"
id="${2:-}"
lang="es"
hold=0
end=""
cuts=()
speed=1
full=0
trim=0
[ -n "$input" ] && [ -n "$id" ] || usage
shift 2
while [ $# -gt 0 ]; do
  case "$1" in
    --lang) lang="${2:-}"; shift 2 ;;
    --hold-start) hold="${2:-}"; shift 2 ;;
    --end) end="${2:-}"; shift 2 ;;
    --cut) [[ "${2:-}" =~ ^[0-9.]+-[0-9.]+$ ]] || usage; cuts+=("$2"); shift 2 ;;
    --full) full=1; shift ;;
    --crop) [[ "${2:-}" =~ ^[0-9]+$ ]] || usage; trim="$2"; shift 2 ;;
    --speed) [[ "${2:-}" =~ ^[0-9]*\.?[0-9]+$ ]] || usage; speed="$2"; shift 2 ;;
    *) usage ;;
  esac
done
[ "$lang" = "es" ] || [ "$lang" = "en" ] || { echo "Unknown language: $lang" >&2; exit 1; }
[ -f "$input" ] || { echo "No such recording: $input" >&2; exit 1; }
[ "$trim" = 0 ] || [ "$full" = 1 ] || { echo "--crop needs --full" >&2; exit 1; }
[ "$full" = 1 ] || [ -f "src/pieces/$id/index.tsx" ] || { echo "Unknown piece: $id" >&2; exit 1; }
command -v ffmpeg > /dev/null || { echo "ffmpeg is missing: brew install ffmpeg" >&2; exit 1; }
awk -v f="$speed" 'BEGIN { exit !(f > 0) }' || usage
awk -v f="$speed" 'BEGIN { exit !(f > 1.4) }' && echo "Warning: --speed $speed is over 1.4, hard to follow." >&2

# The output keeps the frame's proportion: 1600 × (1600 / 1040 × frame height), rounded
# to the nearest even number (yuv420p needs one): 672 gives 1033.8, so 1034, not 1032.
# With --full, the recording's own proportion, rounded the same way.
if [ "$full" = 1 ]; then
  read -r rec_w rec_h < <(ffprobe -v error -select_streams v -show_entries stream=width,height -of csv=p=0 "$input" | tr , ' ')
  rec_w=$((rec_w - 2 * trim)); rec_h=$((rec_h - 2 * trim))
  out_h=$(((1600 * rec_h + rec_w / 2) / rec_w / 2 * 2))
else
  frame_h="$(grep -oE 'height: [0-9]+' "src/pieces/$id/index.tsx" | head -1 | grep -oE '[0-9]+')"
  out_h=$(((1600 * frame_h + 1040) / 2080 * 2))
fi

out_dir="exports/$lang"
mp4="$out_dir/$id.mp4"
poster="$out_dir/$id-poster.png"
mkdir -p "$out_dir"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

# 1. The frame's rectangle: pixels close to #2A5263 (42, 82, 99) turn white and the rest
#    black, and cropdetect returns the box around the white ones. The tolerance (60)
#    allows for the darkened field. The cursor and the white margin never match the
#    field, so they stay outside the box.
#    With --full there is no frame: the whole screen is kept, minus --crop on each side.
if [ "$full" = 1 ]; then
  crop="crop=iw-$((2 * trim)):ih-$((2 * trim)):$trim:$trim"
else
ffmpeg -v error -i "$input" -frames:v 1 "$tmp/first.png"
near="lt(abs(r(X,Y)-42)+abs(g(X,Y)-82)+abs(b(X,Y)-99),60)*255"
crop="$(
  ffmpeg -hide_banner -loop 1 -i "$tmp/first.png" -frames:v 4 \
    -vf "format=gbrp,geq=r='$near':g='$near':b='$near',format=gray,cropdetect=limit=2:round=2:reset=0:skip=0" \
    -f null - 2>&1 | grep -oE 'crop=[0-9]+:[0-9]+:[0-9]+:[0-9]+' | tail -1 || true
)"
[ -n "$crop" ] || { echo "Frame not found: is the recording in ?rec=1?" >&2; exit 1; }
fi
echo "Frame: $crop (w:h:x:y in recording pixels)"

# 2. MP4: crop, color curve, 1600 px wide, 30 fps. Tagged with the sRGB transfer: the
#    values after the curve are already the tokens, so Chrome shows them as they are and
#    they match the untagged poster (with BT.709 Chrome converts them and they come out
#    lighter). The rate cap keeps it under 150 KB/s (1200 kbit/s).
#    macOS records no new frames while the screen is still, so the last frame can come
#    seconds before the end: tpad repeats it, and -t keeps the full length (or --end).
#    That tpad goes before fps=30, on the same timeline as the cuts and --speed: fps
#    rounds where the input ends, and a last frame that lasts only one recording frame
#    (1/60 s, less after --speed) can fall outside the last 1/30 s slot and be dropped.
#    Often that frame is the last click. A second tpad, after fps, repeats the first
#    frame for --hold-start.
#    Each --cut drops the frames between its two seconds and shifts the later ones back
#    by its length, before fps=30: the last frame before the cut lasts until the first
#    one after it, so a cut in a still stretch does not show.
#    --speed divides the timestamps after the cuts. Only the take speeds up: the still at
#    the end has no frames (see above), so it stays as long as in the recording, from the
#    last frame to --end. The total adds it back at its own length.
#    The input is read only up to --end: after --speed, frames past it would land before
#    the total and get in (a focus ring at the end of a take showed up in the poster).
duration="${end:-$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$input")}"
cut_filter=""
removed=0
if [ ${#cuts[@]} -gt 0 ]; then
  keep="1"
  shift_by="0"
  for cut in "${cuts[@]}"; do
    a="${cut%-*}"
    b="${cut#*-}"
    keep="$keep*not(between(t,$a,$b))"
    shift_by="$shift_by+gt(T,$b)*($b-$a)"
    removed="$(awk -v r="$removed" -v a="$a" -v b="$b" 'BEGIN { print r + b - a }')"
  done
  cut_filter="select='$keep',setpts='PTS-($shift_by)/TB',"
fi
speed_filter=""
total="$(awk -v h="$hold" -v d="$duration" -v r="$removed" 'BEGIN { print h + d - r }')"
if [ "$speed" != "1" ]; then
  last="$(ffprobe -v error -select_streams v -show_entries frame=pts_time -of csv=p=0 "$input" |
    awk -v d="$duration" '$1 < d && $1 > m { m = $1 } END { print m + 0 }')"
  # The take, with the cuts before its last frame taken out, and the still after it.
  take="$(awk -v l="$last" -v c="${cuts[*]:-}" 'BEGIN {
    t = l; n = split(c, list, " ")
    for (i = 1; i <= n; i++) { split(list[i], ab, "-"); a = ab[1] < l ? ab[1] : l; b = ab[2] < l ? ab[2] : l; t -= b - a }
    print t }')"
  total="$(awk -v h="$hold" -v t="$take" -v f="$speed" -v d="$duration" -v r="$removed" -v l="$take" \
    'BEGIN { print h + t / f + (d - r - l) }')"
  speed_filter="setpts='PTS/$speed',"
  printf 'Speed: %s× on the first %.2f s of the take, still of %.2f s after it\n' \
    "$speed" "$take" "$(awk -v d="$duration" -v r="$removed" -v l="$take" 'BEGIN { print d - r - l }')"
fi
ffmpeg -v error -y -t "$duration" -i "$input" -an -map_metadata -1 -t "$total" \
  -vf "$cut_filter$speed_filter$crop,curves=interp=pchip:$CURVES,scale=1600:$out_h:flags=lanczos:out_color_matrix=bt709:out_range=tv,tpad=stop_mode=clone:stop_duration=10,fps=30,tpad=start_mode=clone:start_duration=$hold,format=yuv420p,setparams=color_primaries=bt709:color_trc=iec61966-2-1:colorspace=bt709:range=tv" \
  -c:v libx264 -preset slow -crf 20 -maxrate 1100k -bufsize 2200k \
  -movflags +faststart "$mp4"

# 3. Poster: the last frame of the MP4, so it matches the video exactly. It is converted
#    to RGB with the video's BT.709 matrix and then loses the color tags (cICP, gAMA,
#    cHRM): untagged, like the PNGs from capture.ts, it reads as sRGB everywhere.
ffmpeg -v error -y -sseof -0.5 -i "$mp4" -map_metadata -1 \
  -vf "format=rgb24,setparams=color_primaries=unknown:color_trc=unknown:colorspace=unknown" \
  -update 1 "$poster"

# 4. The site's limits.
bytes="$(stat -f %z "$mp4")"
seconds="$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$mp4")"
rate="$(awk -v b="$bytes" -v s="$seconds" 'BEGIN { printf "%d", b / s / 1000 }')"
printf 'Wrote %s: %.1f s, %d KB, %d KB/s\n' "$mp4" "$seconds" $((bytes / 1000)) "$rate"
echo "Wrote $poster"
if [ "$bytes" -gt 6000000 ] || [ "$rate" -gt 150 ]; then
  echo "Over the site's limits (6 MB, 150 KB/s): record a shorter take." >&2
  exit 1
fi
