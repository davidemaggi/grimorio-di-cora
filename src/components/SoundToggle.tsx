// Interruttore del suono delle pagine (spento di default).
import { togglePageSound, useSettings } from '../lib/settings'

export function SoundToggle() {
  const { pageSound } = useSettings()
  return (
    <button
      type="button"
      className="big-button big-button--ghost"
      style={{ alignSelf: 'center' }}
      role="switch"
      aria-checked={pageSound}
      onClick={togglePageSound}
    >
      <span aria-hidden="true">{pageSound ? '🔔' : '🔕'}</span>
      <span className="kid-text">{pageSound ? 'suono sì' : 'suono no'}</span>
    </button>
  )
}
