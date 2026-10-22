// Measures the color shift of a screen recording against the tokens, and prints the
// per-channel curve that encode.sh applies to undo it.
//   node scripts/calibrate.ts <recording.mov>   measure a raw recording: prints the curve
//   node scripts/calibrate.ts <piece.mp4>       verify an encoded video: should match
// The first frame must be c3-panel-de-columna in ?rec=1 as it opens (both cards
// collapsed, scroll at the top): the regions below are places in that frame, at 1x.
import { spawnSync } from 'node:child_process'

const input = process.argv[2]
if (!input) {
  console.error('Usage: node scripts/calibrate.ts <recording>')
  process.exit(1)
}
const env = { ...process.env, PATH: `/opt/homebrew/bin:${process.env.PATH}` }

type Rgb = [number, number, number]
type Ref = {
  name: string
  token: string
  // x, y, width, height in the 1x frame.
  region: [number, number, number, number]
  // 'flat': a solid area. 'ink': text or a thin line, measured on its darkest pixels.
  kind: 'flat' | 'ink'
}

const refs: Ref[] = [
  { name: 'field', token: '#2A5263', region: [100, 300, 60, 60], kind: 'flat' },
  { name: 'sheet (gray 0)', token: '#FFFFFF', region: [600, 140, 100, 30], kind: 'flat' },
  { name: 'switch on (sky 6)', token: '#187DB8', region: [678, 674, 10, 12], kind: 'flat' },
  { name: 'divider (gray 3)', token: '#DCDFEE', region: [400, 112, 100, 8], kind: 'ink' },
  { name: 'label (gray 7)', token: '#515466', region: [304, 144, 150, 22], kind: 'ink' },
  { name: 'input text (gray 8)', token: '#393C4C', region: [320, 186, 115, 26], kind: 'ink' },
  { name: 'title (gray 9)', token: '#222432', region: [304, 60, 130, 28], kind: 'ink' },
]

const probe = spawnSync(
  'ffprobe',
  ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', input],
  { env, encoding: 'utf8' },
)
const [width, height] = probe.stdout.trim().split(',').map(Number)
// Decoded with the video's own tags (BT.709, TV range), as a browser does.
const frame = spawnSync('ffmpeg', ['-v', 'error', '-i', input, '-frames:v', '1', '-vf', 'format=rgb24', '-f', 'rawvideo', '-'], {
  env,
  maxBuffer: width * height * 3 + 1024,
}).stdout

const pixel = (x: number, y: number): Rgb => {
  const i = (y * width + x) * 3
  return [frame[i], frame[i + 1], frame[i + 2]]
}
const luma = ([r, g, b]: Rgb) => 0.2126 * r + 0.7152 * g + 0.0722 * b
const median = (values: number[]) => values.sort((a, b) => a - b)[values.length >> 1]
const hex = (rgb: Rgb) => `#${rgb.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase()}`
const parse = (token: string): Rgb => [1, 3, 5].map((i) => parseInt(token.slice(i, i + 2), 16)) as Rgb

// The frame: the box around the field's pixels (same tolerance as encode.sh).
let [left, top, right, bottom] = [width, height, 0, 0]
const field = parse('#2A5263')
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const p = pixel(x, y)
    if (Math.abs(p[0] - field[0]) + Math.abs(p[1] - field[1]) + Math.abs(p[2] - field[2]) < 60) {
      left = Math.min(left, x)
      top = Math.min(top, y)
      right = Math.max(right, x)
      bottom = Math.max(bottom, y)
    }
  }
}
const scale = (right - left + 1) / 1040

const measured = refs.map((ref) => {
  const [rx, ry, rw, rh] = ref.region
  let pixels: Rgb[] = []
  for (let y = Math.round(top + ry * scale); y < Math.round(top + (ry + rh) * scale); y++) {
    for (let x = Math.round(left + rx * scale); x < Math.round(left + (rx + rw) * scale); x++) {
      pixels.push(pixel(x, y))
    }
  }
  if (ref.kind === 'ink') {
    const darkest = Math.min(...pixels.map(luma))
    pixels = pixels.filter((p) => luma(p) <= darkest + 10)
  }
  return [0, 1, 2].map((c) => median(pixels.map((p) => p[c]))) as Rgb
})

console.log(`Frame ${right - left + 1}×${bottom - top + 1} at ${left},${top}\n`)
for (const [i, ref] of refs.entries()) {
  const target = parse(ref.token)
  const delta = measured[i].map((v, c) => v - target[c])
  console.log(`${ref.name.padEnd(20)} ${hex(measured[i])}  token ${ref.token}  Δ ${delta.join(', ')}`)
}

// One curve per channel through (measured → token), plus black and white. Points too
// close to tell apart are averaged; a point that would make the curve go down is dropped.
const curve = (c: number) => {
  const points = [[0, 0], ...refs.map((ref, i) => [measured[i][c], parse(ref.token)[c]]), [255, 255]].sort(
    (a, b) => a[0] - b[0],
  )
  const merged: number[][] = []
  for (const [x, y] of points) {
    const last = merged.at(-1)
    if (last && x - last[0] < 2) {
      last[0] = (last[0] + x) / 2
      last[1] = (last[1] + y) / 2
    } else if (!last || y >= last[1]) {
      merged.push([x, y])
    }
  }
  return merged.map(([x, y]) => `${(x / 255).toFixed(4)}/${(y / 255).toFixed(4)}`).join(' ')
}
console.log(`\nCURVES="r='${curve(0)}':g='${curve(1)}':b='${curve(2)}'"`)
