// Fruscio della pagina sintetizzato con Web Audio: nessun file audio da scaricare.
// Suona solo se l'utente lo ha attivato nelle impostazioni.
import { settingsState } from './settings'

let context: AudioContext | undefined

export function playPageTurn(): void {
  if (!settingsState.get().pageSound) return
  try {
    context ??= new AudioContext()
    const ctx = context
    if (ctx.state === 'suspended') void ctx.resume()
    const duration = 0.45
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) {
      const t = i / data.length
      // Rumore con inviluppo: attacco veloce, coda morbida, qualche "crepitio" di carta.
      const envelope = Math.sin(Math.PI * Math.min(1, t * 1.6)) ** 2 * (1 - t)
      data[i] = (Math.random() * 2 - 1) * envelope * (Math.random() < 0.02 ? 1.6 : 0.6)
    }
    const source = ctx.createBufferSource()
    source.buffer = buffer
    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 2400
    filter.Q.value = 0.7
    const gain = ctx.createGain()
    gain.gain.value = 0.35
    source.connect(filter).connect(gain).connect(ctx.destination)
    source.start()
  } catch {
    // Audio non disponibile: si gira la pagina in silenzio.
  }
}

/** Piccolo suono di gioia per i mini-giochi e la pagina finale. */
export function playChime(): void {
  if (!settingsState.get().pageSound) return
  try {
    context ??= new AudioContext()
    const ctx = context
    ;[784, 988, 1319].forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      const start = ctx.currentTime + i * 0.09
      osc.frequency.value = freq
      osc.type = 'triangle'
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.exponentialRampToValueAtTime(0.2, start + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.5)
      osc.connect(gain).connect(ctx.destination)
      osc.start(start)
      osc.stop(start + 0.55)
    })
  } catch {
    // Nessun audio: va bene lo stesso.
  }
}
