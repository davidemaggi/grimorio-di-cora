// Navigazione "da libro": ogni spostamento porta con sé la direzione della girata.
// dir 1 = avanti (la pagina gira verso sinistra), -1 = indietro, 0 = nessuna animazione.
import { useCallback } from 'react'
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom'

export type TurnDirection = 1 | -1 | 0

export interface TurnState {
  dir?: TurnDirection
}

export function useTurnPage() {
  const navigate = useNavigate()
  return useCallback(
    (to: string, dir: TurnDirection = 1, replace = false) =>
      navigate(to, { state: { dir } satisfies TurnState, replace }),
    [navigate],
  )
}

/** Direzione della girata per la posizione corrente. Il tasto "indietro" del telefono gira all'indietro. */
export function useTurnDirection(): TurnDirection {
  const location = useLocation()
  const type = useNavigationType()
  const state = location.state as TurnState | null
  if (state?.dir !== undefined) return state.dir
  return type === 'POP' ? -1 : 1
}
