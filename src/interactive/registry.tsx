// Registro dei mini-giochi: nome usato nei contenuti → componente caricato su richiesta.
// TypeScript obbliga a implementare ogni nome elencato in ids.ts.
import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import type { InteractiveId } from './ids'

export interface InteractiveProps {
  /** Da chiamare quando il gioco è stato completato. */
  onComplete: () => void
}

interface InteractiveEntry {
  component: LazyExoticComponent<ComponentType<InteractiveProps>>
  /** Istruzioni brevi, lette dal pulsante 🔊. */
  instructions: string
}

export const interactiveRegistry: Record<InteractiveId, InteractiveEntry> = {
  'cauldron-ingredients': {
    component: lazy(() => import('./CauldronGame')),
    instructions: 'tocca gli ingredienti giusti per la pozione. sono tre!',
  },
}
