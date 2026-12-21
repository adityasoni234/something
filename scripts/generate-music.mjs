/**
 * Generates the gentle, original (and therefore royalty-free) piano loop used
 * by the music player: src/assets/music/until-we-meet-again.mp3
 *
 * Run with:  npm run music
 * Requires ffmpeg for the MP3 conversion; without it a .wav is written instead
 * (then point siteConfig.music.src at "/music/until-we-meet-again.wav").
 */
import { writeFileSync, unlinkSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, 'src/assets/music')
const SR = 44100
const BPM = 66
const BEAT = 60 / BPM
const BAR = BEAT * 4
const BARS = 16
const LOOP = BAR * BARS
const TAIL = 5
const total = Math.ceil((LOOP + TAIL) * SR)
const buf = new Float32Array(total)

const hz = (m) => 440 * Math.pow(2, (m - 69) / 12)

// Soft felt-piano voice
function piano(start, midi, dur, vel) {
  const f = hz(midi)
  const s0 = Math.floor(start * SR)
  const len = Math.floor(Math.min(dur + 3.2, 6) * SR)
  const harm = [1, 0.42, 0.2, 0.09, 0.045]
  for (let i = 0; i < len && s0 + i < total; i++) {
    const t = i / SR
    const att = Math.min(1, t / 0.012)
    const rel = t > dur ? Math.exp(-(t - dur) * 3.2) : 1
    let v = 0
    for (let k = 0; k < harm.length; k++) {
      v += harm[k] * Math.exp(-t * (0.9 + k * 0.9)) * Math.sin(2 * Math.PI * f * (k + 1) * t * (1 + k * 0.0004))
    }
    buf[s0 + i] += v * att * rel * vel
  }
}

// Delicate music-box voice for the melody
function bell(start, midi, vel) {
  const f = hz(midi)
  const s0 = Math.floor(start * SR)
  const len = Math.floor(3.5 * SR)
  for (let i = 0; i < len && s0 + i < total; i++) {
    const t = i / SR
    const att = Math.min(1, t / 0.004)
    const v =
      Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 1.5) +
      0.22 * Math.sin(2 * Math.PI * f * 2 * t) * Math.exp(-t * 3) +
      0.08 * Math.sin(2 * Math.PI * f * 4.17 * t) * Math.exp(-t * 6)
    buf[s0 + i] += v * att * vel
  }
}

// Warm pad underneath
function pad(start, notes, dur, vel) {
  const s0 = Math.floor(start * SR)
  const len = Math.floor((dur + 1) * SR)
  for (let i = 0; i < len && s0 + i < total; i++) {
    const t = i / SR
    const env = Math.min(1, t / 0.9) * (t > dur ? Math.max(0, 1 - (t - dur)) : 1)
    let v = 0
    for (const m of notes) {
      const f = hz(m)
      v += Math.sin(2 * Math.PI * f * t + 0.3 * Math.sin(2 * Math.PI * 0.2 * t)) + 0.5 * Math.sin(2 * Math.PI * f * 1.003 * t)
    }
    buf[s0 + i] += (v / notes.length) * env * vel
  }
}

const CH = {
  Fmaj7: [41, 48, 53, 57, 64],
  Am7: [45, 52, 57, 60, 67],
  Bbmaj7: [46, 53, 58, 62, 69],
  C: [48, 55, 60, 64, 67],
  Dm7: [38, 45, 53, 57, 60],
}
const prog = ['Fmaj7', 'Am7', 'Bbmaj7', 'C', 'Dm7', 'Am7', 'Bbmaj7', 'C']
const melody = [
  [[0, 77, 1.5], [1.5, 76, 0.5], [2, 72, 2]],
  [[0, 76, 1.5], [1.5, 74, 0.5], [2, 72, 2]],
  [[0, 74, 1], [1, 72, 1], [2, 70, 1], [3, 69, 1]],
  [[0, 67, 3], [3, 72, 1]],
  [[0, 77, 1.5], [1.5, 76, 0.5], [2, 74, 1], [3, 72, 1]],
  [[0, 76, 2], [2, 72, 1], [3, 69, 1]],
  [[0, 70, 1], [1, 74, 1], [2, 72, 1], [3, 70, 1]],
  [[0, 69, 2], [2, 67, 2]],
]
const pattern = [0, 1, 2, 3, 4, 3, 2, 1]

for (let bar = 0; bar < BARS; bar++) {
  const t0 = bar * BAR
  const chord = CH[prog[bar % 8]]
  pattern.forEach((idx, n) => {
    const vel = idx === 0 ? 0.3 : 0.17 + (n % 2 ? 0 : 0.03)
    piano(t0 + n * (BEAT / 2) + (Math.random() - 0.5) * 0.008, chord[idx], BEAT * 0.9, vel)
  })
  pad(t0, chord.slice(1, 4), BAR, 0.05)
  // first pass: melody sparse; second pass: full melody
  const line = melody[bar % 8]
  line.forEach(([b, m], j) => {
    if (bar < 8 && j % 2 === 1 && bar % 2 === 0) return
    bell(t0 + b * BEAT, m, bar < 8 ? 0.12 : 0.15)
  })
}

// Simple reverb (Schroeder comb filters)
const wet = new Float32Array(total)
for (const [d, g] of [[1557, 0.8], [1617, 0.79], [1491, 0.81], [1422, 0.78]]) {
  const line = new Float32Array(d)
  let p = 0
  let lp = 0
  for (let i = 0; i < total; i++) {
    const out = line[p]
    lp = out * 0.6 + lp * 0.4
    line[p] = buf[i] + lp * g
    wet[i] += out * 0.25
    p = (p + 1) % d
  }
}
const mix = new Float32Array(total)
for (let i = 0; i < total; i++) mix[i] = buf[i] * 0.8 + wet[i] * 0.45

// Fold the tail back onto the start so the loop is seamless
const loopLen = Math.floor(LOOP * SR)
const out = mix.slice(0, loopLen)
for (let i = loopLen; i < total; i++) out[i - loopLen] += mix[i]

let peak = 0
for (const v of out) peak = Math.max(peak, Math.abs(v))
const gain = 0.82 / peak

const data = Buffer.alloc(44 + out.length * 2)
data.write('RIFF', 0)
data.writeUInt32LE(36 + out.length * 2, 4)
data.write('WAVEfmt ', 8)
data.writeUInt32LE(16, 16)
data.writeUInt16LE(1, 20)
data.writeUInt16LE(1, 22)
data.writeUInt32LE(SR, 24)
data.writeUInt32LE(SR * 2, 28)
data.writeUInt16LE(2, 32)
data.writeUInt16LE(16, 34)
data.write('data', 36)
data.writeUInt32LE(out.length * 2, 40)
out.forEach((v, i) => data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v * gain)) * 32767), 44 + i * 2))

const wav = path.join(outDir, 'until-we-meet-again.wav')
const mp3 = path.join(outDir, 'until-we-meet-again.mp3')
writeFileSync(wav, data)
try {
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', wav, '-codec:a', 'libmp3lame', '-b:a', '128k', mp3])
  if (existsSync(mp3)) unlinkSync(wav)
  console.log('✓ Wrote', path.relative(root, mp3))
} catch {
  console.log('✓ Wrote', path.relative(root, wav), '(ffmpeg not found — update music.src to the .wav file)')
}
