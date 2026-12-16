// Riquadro "PER L'ADULTO": l'unico posto dove è ammesso testo più piccolo e non maiuscolo.
import type { ExerciseData } from '../content/schema'
import './AdultBox.css'

export function AdultBox({ notes }: { notes: ExerciseData['adultNotes'] }) {
  return (
    <details className="adult-box">
      <summary className="adult-box__summary kid-text">
        <span aria-hidden="true">🔑</span> per l’adulto
      </summary>
      <div className="adult-box__body">
        <h4>Materiali</h4>
        <ul>
          {notes.materials.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        <h4>Sicurezza</h4>
        <ul>
          {notes.safety.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <h4>Il segreto del trucco</h4>
        <p>{notes.secret}</p>
      </div>
    </details>
  )
}
