// Grande pulsante 🔊 che legge il testo della pagina.
import { useSpeech } from '../lib/speech'
import './ReadAloudButton.css'

export function ReadAloudButton({ text }: { text: string }) {
  const { available, speaking, speak, stop } = useSpeech()
  if (!available) return null
  return (
    <button
      type="button"
      className={`read-aloud ${speaking ? 'read-aloud--speaking' : ''}`}
      aria-label={speaking ? 'smetti di leggere' : 'leggi ad alta voce'}
      aria-pressed={speaking}
      onClick={() => (speaking ? stop() : speak(text))}
    >
      <span aria-hidden="true">{speaking ? '⏹' : '🔊'}</span>
    </button>
  )
}
