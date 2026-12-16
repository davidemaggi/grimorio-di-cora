// Plugin Vite: valida tutti i contenuti all'avvio della build (e del server di sviluppo).
// Se un contenuto non è valido, la build fallisce con l'elenco dei problemi.
import type { Plugin } from 'vite'
import { loadAndCheckBook } from '../scripts/lib/content'

export function contentValidation(): Plugin {
  return {
    name: 'grimorio:content-validation',
    buildStart() {
      const book = loadAndCheckBook()
      const count = book.years.flatMap((y) => y.subjects.flatMap((s) => s.exercises)).length
      this.info(`contenuti validi: ${book.years.length} anni, ${count} esercizi`)
    },
    handleHotUpdate({ file, server }) {
      if (!file.includes('/content/')) return
      try {
        loadAndCheckBook()
      } catch (e) {
        server.config.logger.error((e as Error).message)
      }
    },
  }
}
