// Interruttore del suono delle pagine (spento di default).
import { togglePageSound, useSettings } from '../lib/settings'
import { Icon } from './ornaments/Icon'

export function SoundToggle() {
  const { pageSound } = useSettings()
  return (
    <button
      type="button"
      className="big-button big-button--ghost"
      role="switch"
      aria-checked={pageSound}
      onClick={togglePageSound}
    >
      <Icon name={pageSound ? 'bell' : 'bellOff'} />
      <span className="kid-text">{pageSound ? 'suono sì' : 'suono no'}</span>
    </button>
  )
}
