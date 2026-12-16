# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Cora, 6 anni, sta imparando a leggere. Usa l'app su telefono e tablet (principalmente in verticale), spesso insieme a un adulto (zio, genitori) che prepara i materiali e legge il riquadro "per l'adulto". Il suo compito: sfogliare il libro, scegliere una magia, seguirla un passo alla volta e guadagnare un adesivo.

## Product Purpose

Un libro di testo di una scuola di magia, tutto suo ("Il Grimorio di Cora"), con trucchi e attività reali e sicure organizzati per anno e materia. Serve a farle fare esperimenti veri con le mani e, intanto, a farle venire voglia di leggere. Successo = effetto wow: Cora vuole riaprirlo ogni giorno e lo mostra orgogliosa a tutti.

## Positioning

Non è un'app di giochi: è un oggetto-libro personale, con il suo nome sulla pagina del proprietario, che si sfoglia come un libro vero e porta ad attività fisiche reali (pozioni con bicarbonato, carte, semi, torce). Il mondo è originale: nessun riferimento a saghe esistenti, incantesimi inventati in italiano giocoso.

## Operating Context

- Uso a casa, al tavolo o sul divano, con luce domestica; durante le attività il telefono è appoggiato vicino a materiali sporchi o bagnati.
- Una magia per sessione, 10–30 minuti; alcune durano più giorni (diario del fagiolo).
- La bambina legge lentamente: il pulsante 🔊 legge ad alta voce ogni pagina.
- Installata come PWA, usata offline.

## Capabilities and Constraints

- Contenuti solo dati (JSON per anno/materia/esercizio), validati alla build.
- Testo per la bambina: maiuscolo via CSS, corpo ≥ 28px su telefono, frasi ≤ 12 parole, ≤ 3 frasi per pagina; font corpo leggibile (Andika); font decorativo solo per i titoli.
- Tocchi ≥ 56px, alto contrasto, nessun testo piccolo tranne il riquadro "per l'adulto".
- Un passo per pagina, girata di pagina 3D (swipe e tocco), dissolvenza con reduced motion, nastro segnalibro sempre visibile per tornare all'indice.
- Immagini acquerello generate da un altro agente (Codex) secondo IMAGES.md; finché mancano, l'app mostra segnaposto e deve restare bella anche senza.
- Regole di sicurezza rigide sui contenuti (vedi src/content/rules.ts).

## Brand Commitments

- Nome: "Il Grimorio di Cora"; il nome della proprietaria viene dalla configurazione.
- Libro di testo di una scuola di magia; palette pergamena e luce di candela (ambra, bordeaux scuro, verde bosco, oro); illustrazioni ad acquerello fiabesco.
- Mascotte originale: Piumino, un gufetto tondo con un cappellino a punta.
- Tutto in italiano. Nessuna proprietà intellettuale di terzi (niente Hogwarts, case, stemmi, personaggi, incantesimi canonici).

## Evidence on Hand

- Contenuti: content/ (primo anno in scrittura, 28 esercizi previsti).
- Illustrazioni: non ancora presenti, in generazione; percorsi in src/content/paths.ts.

## Product Principles

1. Un libro vero, non un sito: ogni schermata è una pagina di un oggetto fisico prezioso.
2. Meraviglia al primo tocco: intro, copertina e adesivi devono stupire una bambina di 6 anni.
3. Leggibile prima di tutto: la decorazione non tocca mai la leggibilità del testo per lei.
4. Sicurezza non negoziabile nei contenuti.
5. Aggiungere magie e anni è solo aggiungere dati.

## Accessibility & Inclusion

Lettrice principiante: testo grande, maiuscolo, alta leggibilità, lettura ad alta voce in it-IT, tocchi grandi, rispetto di prefers-reduced-motion.
