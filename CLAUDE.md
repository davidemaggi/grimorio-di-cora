# CLAUDE.md

Istruzioni per chi lavora su questo repository (persone e agenti).

## Regole fisse

- **Tutto in italiano:** interfaccia, contenuti, documentazione, commenti nel codice, messaggi di
  commit, output di test e script. Gli identificatori nel codice restano in inglese.
- **Nessuna attribuzione** ad assistenti o strumenti nei commit, nelle PR e nei commenti.
- **Repository pubblico:** niente dati personali oltre al nome "Cora" già presente nei contenuti.
- **Mondo originale:** niente riferimenti a saghe esistenti (scuole, casate, incantesimi famosi).
  Gli incantesimi sono inventati, in italiano giocoso.
- **Le immagini non si creano qui.** Le genera Codex a partire da `IMAGES.md`. Qui si scrivono solo
  i prompt, e l'app deve funzionare anche quando le immagini mancano.
- **Mobile first:** telefono e tablet, soprattutto in verticale.

## Sicurezza dei contenuti (non negoziabile)

- Solo materiali domestici sicuri: bicarbonato e aceto, cavolo rosso, latte con colorante e
  detersivo, amido di mais, acqua, carta, carte da gioco, monete, torcia, semi, cotone, trucchi per
  il viso per bambini.
- Vietati: fuoco o candele accese dalla bambina, liquidi caldi, attrezzi taglienti, borace,
  candeggina, qualunque pozione da bere o mangiare, oggetti piccoli da soffocamento, palloncini,
  qualsiasi cosa vicino agli occhi.
- Liquidi, sporco o trucco per il viso richiedono `withAdult: true`. Il trucco va con la nota per
  l'adulto: prova su un piccolo punto della pelle e solo cosmetici per bambini.
- Ogni esercizio ha `adultNotes` con materiali, `safety` non vuoto e `secret`.
- Le regole vivono in `src/content/rules.ts` e le applica `tests/safety.test.ts`. Se aggiungi una
  regola, aggiungi anche un caso negativo nel test.

## Regole di lettura (per una bambina di 6 anni)

- Testi per la bambina in **minuscolo** nel JSON: il maiuscolo lo fa il CSS (`.kid-text`).
- Al massimo 12 parole per frase e 3 frasi per passo. Lo verifica il test.
- Corpo del testo ≥ 28px (Andika), titoli in Cinzel, tocchi ≥ 56px (lo verifica l'e2e).
- Solo il riquadro "per l'adulto" può avere testo più piccolo e non maiuscolo.

## Mappa del codice

| Percorso                     | Contenuto                                                               |
| ---------------------------- | ----------------------------------------------------------------------- |
| `content/`                   | Tutti i contenuti JSON: config, anni, materie, esercizi                 |
| `src/content/schema.ts`      | Schema zod: fonte unica della forma dei contenuti                       |
| `src/content/assemble.ts`    | Funzione pura che costruisce il `Book` dai JSON (browser, build, test)  |
| `src/content/paths.ts`       | Convenzione dei percorsi delle immagini (app e script)                  |
| `src/content/rules.ts`       | Parole vietate, regole di sicurezza e di lettura                        |
| `vite/content-validation.ts` | Plugin che valida i contenuti all'avvio della build                     |
| `src/routes/`                | Le pagine del libro (intro, copertina, indice, materia, esercizio, ...) |
| `src/components/`            | Pagina, girata, nastro, immagini, adesivi, riquadro per l'adulto        |
| `src/components/ornaments/`  | Ornamenti miniati: iniziali, cornici, Piumino, icone                    |
| `src/interactive/`           | Mini-giochi (`ids.ts` elenca i nomi ammessi, `registry.tsx` li carica)  |
| `src/lib/`                   | Progressi, salvataggi (localStorage in try/catch), voce, suoni          |
| `scripts/`                   | Manifest immagini, icone PWA, icona segnaposto                          |
| `tests/` · `e2e/`            | Vitest (dati e logica) · Playwright (percorso completo)                 |

## Comandi da lanciare prima di un commit

```sh
npm run lint && npm test && npm run build && npm run e2e
```

Se hai cambiato contenuti, lancia anche `npm run images:manifest`. `IMAGES.md` e
`images.manifest.json` sono generati: non si modificano a mano e Prettier li ignora.

## Convenzioni

- Nome del file di un esercizio: `<nn>-<id>.json`, con `nn` uguale all'ordine e `id` uguale al
  campo `id`. La chiave dei progressi è `y<anno>/<materia>/<id>`: non rinominare gli `id` già
  pubblicati, o Cora perde gli adesivi.
- Le rotte usano HashRouter (`#/year/1/pozioni/...`) perché GitHub Pages non ha riscritture.
- `base` di Vite: `/grimorio-di-cora/`. Per i file in `public/` usa `assetUrl()`.
- Le animazioni rispettano `prefers-reduced-motion`: con il movimento ridotto, la girata diventa una
  dissolvenza.
- Per un nuovo mini-gioco: aggiungi il nome in `src/interactive/ids.ts`, il componente in
  `registry.tsx` (caricato in modo pigro), poi `interactive: { component, afterStep }` nel JSON.
- Il design system ("bestiario miniato") è in `DESIGN.md`. Usa i token e gli ornamenti esistenti
  prima di inventarne di nuovi.

## Pubblicazione

Ogni push su `main` passa da lint, test, build ed e2e in GitHub Actions, poi va su Pages. Prima di
dire che una fase è finita, controlla che l'azione sia verde (`gh run watch`).
