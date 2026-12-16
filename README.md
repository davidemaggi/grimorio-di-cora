# Il Grimorio di Cora

Il libro di testo di una scuola di magia, fatto per Cora (6 anni) che sta imparando a leggere.
Dentro ci sono trucchi e attività vere e sicure, divise per anno e per materia: pozioni con il
bicarbonato, trucchi con le carte, semi che germogliano, costellazioni con la torcia.

È una PWA: si apre dal browser e si installa sulla schermata Home del telefono o del tablet. Una
volta installata funziona anche senza rete.

**Indirizzo:** <https://davidemaggi.github.io/grimorio-di-cora/>

## Com'è fatto

- **Un libro da sfogliare.** Intro, copertina di tela che si apre col tocco, pagina "questo libro
  appartiene a", indice delle materie, poi un passo per pagina con la girata 3D. Si gira con lo
  swipe o con i sigilli in basso. Il nastro segnalibro riporta sempre all'indice.
- **Per chi impara a leggere.** Testo in maiuscolo e molto grande (Andika, almeno 28px). Frasi di
  massimo 12 parole e passi di massimo 3 frasi. Il bottone 🔊 legge la pagina ad alta voce.
- **Un riquadro "per l'adulto"** in ogni magia: materiali, note di sicurezza e il segreto del trucco.
- **Adesivi** come premio per ogni magia finita. Il diario dei giorni per le attività lunghe, come
  il fagiolo. Il calderone è un mini-gioco.
- **Tutto è un dato.** Esercizi, materie e anni sono file JSON in `content/`. Aggiungere una magia
  non richiede codice.

## Sicurezza dei contenuti

Valgono solo materiali domestici sicuri. Niente fuoco, liquidi caldi, attrezzi taglienti, borace o
candeggina, niente da bere o mangiare, niente oggetti piccoli o palloncini, niente vicino agli
occhi. Il trucco per il viso è solo cosmetico per bambini, con la prova su un piccolo punto della
pelle.

Le regole sono in [`src/content/rules.ts`](src/content/rules.ts) e un test le fa rispettare
([`tests/safety.test.ts`](tests/safety.test.ts)). Un esercizio fallisce la build se contiene parole
vietate, se gli mancano note di sicurezza o segreto, o se parla di liquidi, sporco o trucco senza
`withAdult: true`.

## Comandi

| Comando                   | Cosa fa                                                                   |
| ------------------------- | ------------------------------------------------------------------------- |
| `npm install`             | Installa le dipendenze                                                    |
| `npm run dev`             | Avvia l'app in locale, raggiungibile anche dal telefono sulla stessa rete |
| `npm test`                | Test di contenuti, sicurezza, regole di lettura, manifest e salvataggi    |
| `npm run e2e`             | Build e percorso completo nel browser (Pixel 7, iPhone SE, iPad Mini)     |
| `npm run lint`            | ESLint e Prettier                                                         |
| `npm run build`           | Valida i contenuti e prepara `dist/` (fallisce se un JSON non va bene)    |
| `npm run images:manifest` | Aggiorna `IMAGES.md` e `images.manifest.json` con le immagini da generare |
| `npm run icons`           | Rigenera le icone della PWA da `assets/icon-master.png`                   |

La prima volta che lanci `npm run e2e` serve anche `npx playwright install chromium`.

## Pubblicazione

Ogni push su `main` avvia l'azione "Pubblica su GitHub Pages". Fa lint, test, build e test
end-to-end, poi pubblica. Se un controllo fallisce, il sito resta alla versione precedente.

L'app non deve finire sui motori di ricerca. Ogni pagina ha `<meta name="robots" content="noindex">`
e c'è anche `public/robots.txt` con `Disallow: /`. Su un sito di progetto, però, i crawler leggono
solo il robots.txt alla radice del dominio, quindi la protezione vera è il meta noindex.

## Come aggiungere un esercizio (≤ 10 passi)

1. Scegli la materia, ad esempio `content/years/1/subjects/pozioni/exercises/`.
2. Copia un esercizio simile. Chiama il file `<nn>-<id>.json`: `nn` è la posizione (`05`) e `id` è
   lo stesso valore del campo `"id"`, in minuscolo con i trattini.
3. Scrivi titolo, sottotitolo, materiali e passi **in minuscolo**: il maiuscolo lo mette l'app.
   Ogni frase ha al massimo 12 parole e ogni passo al massimo 3 frasi.
4. Compila il riquadro per l'adulto in `adultNotes`: materiali, almeno una nota in `safety` e il
   `secret` del trucco.
5. Metti `withAdult: true` se ci sono liquidi, sporco o trucco, e scrivi gli `hazards` giusti.
6. Scrivi un `imagePrompt` per ogni passo, più `coverPrompt` e `sticker.prompt`. Vale la guida di
   stile in `IMAGES.md`.
7. Esegui `npm test`. Se una regola di sicurezza o di lettura non passa, il test dice quale e dove.
8. Esegui `npm run images:manifest` e passa a Codex le nuove righe di `IMAGES.md`.
9. Controlla la pagina con `npm run dev`, dal telefono.
10. Fai commit e push su `main`: si pubblica da sola.

## Come aggiungere un anno (≤ 10 passi)

1. Crea `content/years/<n>/year.json` con `year`, `title` (es. `"terzo anno"`) e `status`.
2. Finché l'anno non è pronto usa `"status": "comingSoon"`: l'indice mostra "prossimamente".
3. Per ogni materia crea `content/years/<n>/subjects/<id>/subject.json` con `id`, `title`, `spell`,
   `description`, `order`, `color` e `headerPrompt`.
4. Aggiungi gli esercizi in `subjects/<id>/exercises/`, come nella guida sopra.
5. Quando è tutto pronto, passa a `"status": "open"`.
6. Esegui `npm test` e `npm run build`. La build si ferma se un file non è valido.
7. Esegui `npm run images:manifest` per l'elenco delle nuove immagini.
8. Fai commit e push su `main`.

## Immagini

Le illustrazioni le genera Codex e non sono nel repository finché non arrivano. Finché un'immagine
manca, l'app mostra una tavola incisa con la sua descrizione, quindi non si rompe niente.
`IMAGES.md` contiene la guida di stile e una scheda per ogni immagine, con percorso, dimensioni,
prompt e stato. Basta salvare il file WebP nel percorso indicato dentro `public/`.

L'icona dell'app nasce da `assets/icon-master.png` (1024×1024). Per cambiarla basta sovrascrivere il
file e fare push: le icone vengono rigenerate a ogni build. In `assets/reference/` ci sono i fogli
dei personaggi (Piumino e l'apprendista): passali a Codex insieme ai prompt, così le nuove immagini
restano coerenti con quelle esistenti.

## Tecnologia

Vite, React 19, TypeScript strict, `motion` per le animazioni, zod per lo schema dei contenuti,
React Router con HashRouter, `vite-plugin-pwa`, Vitest e Playwright. Il design system è descritto
in [`DESIGN.md`](DESIGN.md) e le misure di qualità in [`docs/LIGHTHOUSE.md`](docs/LIGHTHOUSE.md).
