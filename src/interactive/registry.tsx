// Registro dei mini-giochi: nome usato nei contenuti → componente caricato su richiesta.
import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import type { InteractiveId } from './ids'

export interface InteractiveProps {
  /** Da chiamare quando il gioco è stato completato. */
  onComplete: () => void
}

export const interactiveRegistry: Record<
  InteractiveId,
  LazyExoticComponent<ComponentType<InteractiveProps>>
> = {
  'cauldron-ingredients': lazy(() => import('./CauldronGame')),
}
