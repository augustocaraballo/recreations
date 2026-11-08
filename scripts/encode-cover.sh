#!/usr/bin/env bash
# Encodes a cover exported from Figma Motion (3040 × 1440, 19:9, 30 fps) for the site.
#
#   npm run encode-cover -- <video> <name> [--poster-at <s>] [--still-at <s>]
#
# Unlike encode.sh: no field crop, no color curve and no speed change (the Figma timing
# is final). It scales to 2560 × 1212 with lanczos and encodes H.264, 30 fps, yuv420p,
# no audio, faststart, tagged sRGB. CRF starts at 20 and rises by 2 until the file fits
# the site's budget (≤ 150 KB/s and ≤ 6 MB); it never goes past 28, and warns instead.
#
# Output in exports/portadas/video/: <name>.mp4, <name>-poster.png (frame 0 by default)
# and, with --still-at, <name>-still.png. PNGs carry no color tags, like encode.sh.
set -euo pipefail

# Homebrew's ffmpeg is not on the PATH of every shell.
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"

usage() {
  echo "Usage: npm run encode-cover -- <video> <name> [--poster-at <s>] [--still-at <s>]" >&2
  exit 1
}

input="${1:-}"; name="${2:-}"
[ -n "$input" ] && [ -n "$name" ] || usage
shift 2
poster_at=0; still_at=""
while [ $# -gt 0 ]; do
  case "$1" in
    --poster-at) [[ "${2:-}" =~ ^[0-9]*\.?[0-9]+$ ]] || usage; poster_at="$2"; shift 2 ;;
    --still-at) [[ "${2:-}" =~ ^[0-9]*\.?[0-9]+$ ]] || usage; still_at="$2"; shift 2 ;;
    *) usage ;;
  esac
done

command -v ffmpeg > /dev/null || { echo "ffmpeg is missing: brew install ffmpeg" >&2; exit 1; }
[ -f "$input" ] || { echo "Not found: $input" >&2; exit 1; }

# 1. Input check: the Figma export at 2x.
read -r w h fps < <(ffprobe -v error -select_streams v:0 \
  -show_entries stream=width,height,r_frame_rate -of csv=p=0 "$input" | tr ',' ' ')
if [ "$w" != 3040 ] || [ "$h" != 1440 ] || [ "$fps" != "30/1" ]; then
  echo "Expected 3040 × 1440 at 30 fps, got $w × $h at $fps" >&2; exit 1
fi
frames=$(ffprobe -v error -select_streams v:0 -count_packets \
  -show_entries stream=nb_read_packets -of csv=p=0 "$input")
duration=$(awk -v n="$frames" 'BEGIN { printf "%.3f", n / 30 }')

out_dir="exports/portadas/video"
mkdir -p "$out_dir"
mp4="$out_dir/$name.mp4"
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT

# 2. MP4, CRF 20 → 28 until it fits the budget. Tagged with the sRGB transfer, like
#    encode.sh, so Chrome shows the values as they are.
max_rate=150000   # bytes per second
max_size=6000000  # bytes
crf=20
while :; do
  ffmpeg -v error -y -i "$input" -an -map_metadata -1 \
    -vf "scale=2560:1212:flags=lanczos:in_color_matrix=bt709:out_color_matrix=bt709:in_range=tv:out_range=tv,fps=30,format=yuv420p,setparams=color_primaries=bt709:color_trc=iec61966-2-1:colorspace=bt709:range=tv" \
    -c:v libx264 -preset slow -crf "$crf" -movflags +faststart "$tmp/out.mp4"
  size=$(stat -f %z "$tmp/out.mp4")
  rate=$(awk -v s="$size" -v d="$duration" 'BEGIN { printf "%.0f", s / d }')
  if [ "$rate" -le "$max_rate" ] && [ "$size" -le "$max_size" ]; then fits=yes; break; fi
  if [ "$crf" -ge 28 ]; then fits=no; break; fi
  crf=$((crf + 2))
done
mv "$tmp/out.mp4" "$mp4"

# 3. Poster and still: one frame of the encoded MP4, as RGB without color tags.
frame_png() { # <seconds> <out.png>
  local n; n=$(awk -v s="$1" 'BEGIN { printf "%d", s * 30 + 0.5 }')
  [ "$n" -lt "$frames" ] || { echo "Frame $n is past the end ($frames frames)" >&2; exit 1; }
  ffmpeg -v error -y -i "$mp4" -map_metadata -1 \
    -vf "select=eq(n\,$n),format=rgb24,setparams=color_primaries=unknown:color_trc=unknown:colorspace=unknown" \
    -frames:v 1 "$2"
}
frame_png "$poster_at" "$out_dir/$name-poster.png"
[ -z "$still_at" ] || frame_png "$still_at" "$out_dir/$name-still.png"

kbs=$(awk -v r="$rate" 'BEGIN { printf "%.0f", r / 1000 }')
mb=$(awk -v s="$size" 'BEGIN { printf "%.2f", s / 1000000 }')
echo "$name: CRF $crf, $kbs KB/s, $mb MB, $duration s ($frames frames)"
[ "$fits" = yes ] || echo "WARNING: over budget at CRF 28 (≤ 150 KB/s, ≤ 6 MB); kept CRF 28" >&2
