// Lettura ad alta voce con la Web Speech API (it-IT, un po' più lenta del normale).
// Se il browser non la supporta o non ha una voce italiana, il pulsante non compare: nessun errore.
import { useCallback, useEffect, useState } from 'react'

const RATE = 0.85

function synth(): SpeechSynthesis | undefined {
  try {
    return typeof window !== 'undefined' && 'speechSynthesis' in window
      ? window.speechSynthesis
      : undefined
  } catch {
    return undefined
  }
}

function findItalianVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  const italian = voices.filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith('it'))
  return italian.find((v) => v.lang.toLowerCase() === 'it-it' && v.localService) ?? italian[0]
}

/** Toglie emoji e simboli che la voce leggerebbe in modo strano. */
export function speakableText(text: string): string {
  return text
    .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function useSpeech() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>(() => {
    try {
      return synth()?.getVoices() ?? []
    } catch {
      return []
    }
  })
  const [speaking, setSpeaking] = useState(false)

  useEffect(() => {
    const s = synth()
    if (!s) return
    const update = () => {
      try {
        setVoices(s.getVoices())
      } catch {
        // ignora
      }
    }
    s.addEventListener?.('voiceschanged', update)
    return () => {
      s.removeEventListener?.('voiceschanged', update)
      try {
        s.cancel()
      } catch {
        // ignora
      }
    }
  }, [])

  const voice = findItalianVoice(voices)
  // Alcuni browser (iOS) caricano le voci in ritardo: se l'elenco è vuoto proviamo con lang it-IT.
  const available = !!synth() && (voices.length === 0 || !!voice)

  const speak = useCallback(
    (text: string) => {
      const s = synth()
      if (!s) return
      try {
        s.cancel()
        const utterance = new SpeechSynthesisUtterance(speakableText(text))
        utterance.lang = 'it-IT'
        if (voice) utterance.voice = voice
        utterance.rate = RATE
        utterance.onend = () => setSpeaking(false)
        utterance.onerror = () => setSpeaking(false)
        setSpeaking(true)
        s.speak(utterance)
      } catch {
        setSpeaking(false)
      }
    },
    [voice],
  )

  const stop = useCallback(() => {
    try {
      synth()?.cancel()
    } catch {
      // ignora
    }
    setSpeaking(false)
  }, [])

  return { available, speaking, speak, stop }
}
