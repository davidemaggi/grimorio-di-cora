# Misure Lighthouse

Rilevazione del 16 dicembre 2026 sulla build di produzione (`vite preview`), con Lighthouse 12 in
modalità mobile (Moto G Power emulato, rete 4G lenta simulata) e Chromium di Playwright.
Le immagini non c'erano ancora: tutte le illustrazioni erano segnaposto.

| Pagina                                    | Prestazioni | Accessibilità | Best practice |
| ----------------------------------------- | ----------- | ------------- | ------------- |
| Intro (`#/`)                              | 91          | 100           | 100           |
| Indice (`#/index`)                        | 92          | 100           | 100           |
| Materia (`#/year/1/pozioni`)              | 92          | 100           | 100           |
| Apertura esercizio (`…/vulcano…/0`)       | 92          | 100           | 100           |
| Mini-gioco del calderone (`…/vulcano…/2`) | 93          | 100           | 100           |
| Adesivi (`#/stickers`)                    | 92          | 100           | 100           |

**SEO: 60 di proposito.** La pagina ha `noindex` e il robots.txt blocca tutto, perché l'app non deve
finire sui motori di ricerca. Lighthouse lo conta come difetto.

## Note

- **PWA.** Lighthouse 12 non ha più la categoria PWA. L'installabilità si verifica in Chrome:
  DevTools → Application → Manifest (nessun errore, icone 192/512 e maskable) e Service Workers
  (attivo, 25 file in precache). Sul telefono basta il test pratico: "Aggiungi a Home", poi
  modalità aereo, e il libro si apre lo stesso.
- **FCP ~2,5 s su 4G lenta simulata.** È dovuto soprattutto al JavaScript iniziale (React, motion,
  zod: circa 160 kB gzip divisi in pezzi che restano in cache). Dalla seconda apertura il service
  worker serve tutto in locale.
- **Speed index dell'intro (5,3 s).** È l'animazione di apertura voluta: la polvere d'oro sale per
  alcuni secondi. Non è un ritardo di caricamento.
- **`label-content-name-mismatch` sull'indice.** Falso positivo che non pesa sul punteggio.
  L'iniziale miniata ("P") è nascosta ai lettori di schermo, ma Lighthouse la conta come testo
  visibile. L'etichetta ("pozioni: 2 magie fatte su 4") contiene comunque il nome della materia.
- **Le immagini sono arrivate dopo questa misura** (216 WebP, 35 MB in tutto, circa 160 kB
  l'una): conviene rifarla. Sono WebP scaricate solo quando si
  apre la loro pagina (ogni pagina monta solo le sue), messe in cache al primo uso e mai in precache.

## Come rifare la misura (≤ 10 passi)

1. `npm run build`
2. `npx vite preview --port 4180`
3. In un altro terminale:
   `export CHROME_PATH="$(node -e "console.log(require('playwright').chromium.executablePath())")"`
4. `npx lighthouse@12 "http://localhost:4180/grimorio-di-cora/#/index" --view`
5. Ripeti per le altre pagine della tabella.
6. Aggiorna questa pagina con la data e i nuovi numeri.
