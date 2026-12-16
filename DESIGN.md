# Design system: "bestiario miniato"

Il Grimorio sembra un manoscritto miniato: vello chiaro, inchiostro bruno, rubriche in vermiglio,
campi blu lapislazzuli e foglia d'oro. La legatura è in tela rosso scuro e il libro sta su una
scrivania scura. Questo documento descrive le scelte così come sono nel codice: se cambi un token,
aggiorna anche qui.

## Principi

1. **È un oggetto, non un sito.** Ogni schermata è una pagina del libro: margini, cornice e girata.
   Niente barre di navigazione, card o griglie da sito web.
2. **La bambina legge da sola.** Il testo grande e chiaro vince sempre sulla decorazione.
   L'ornamento sta nei margini, nelle iniziali e nei titoli, mai dentro il testo da leggere.
3. **Meraviglia con misura.** Una sola sorpresa per pagina: il timbro dell'adesivo, il calderone
   che bolle, la copertina che si apre. Il resto è calmo.
4. **Il dito di una bambina.** Bersagli di almeno 56px (di solito 64px), lontani tra loro. Nessuna
   interazione che funzioni solo con l'hover.

## Colore (`src/styles/global.css`)

| Token            | Valore    | Uso                                                   |
| ---------------- | --------- | ----------------------------------------------------- |
| `--vellum`       | `#f1e2bd` | Fondo pagina (con la grana `--vellum-grain`)          |
| `--vellum-light` | `#f8eed3` | Riquadri chiari, interno dei bottoni                  |
| `--vellum-dark`  | `#e2cc98` | Bordi tenui, zone incise                              |
| `--ink`          | `#2b1a10` | Testo per la bambina (contrasto ~13:1 sul vello)      |
| `--ink-soft`     | `#57391f` | Testo secondario e riquadro per l'adulto              |
| `--vermilion`    | `#7a1f1f` | Rubriche, iniziali, capolettera, "magia riuscita"     |
| `--lapis`        | `#1f3a5f` | Campi delle iniziali, risguardi, cappello di Piumino  |
| `--gold`         | `#c9952c` | Filetti, cornici, stelle, segni di avanzamento        |
| `--gold-bright`  | `#e9bf55` | Oro in luce (copertina, scintille)                    |
| `--gold-dull`    | `#a8864a` | Oro spento: adesivi da guadagnare, bordi del riquadro |
| `--forest`       | `#2f4a2c` | Badge del diario, chiave del riquadro per l'adulto    |
| `--bookcloth`    | `#4a1414` | Tela della copertina                                  |
| `--desk`         | `#1c0b0e` | Scrivania dietro al libro, `theme-color` della PWA    |

Ogni materia ha un suo colore (`color` in `subject.json`). Si usa per l'iniziale e per i titoli
della materia, sempre su vello e mai come fondo di un testo lungo.

## Tipografia

- **Corpo:** Andika, `--text-body` = `clamp(28px, 2.2vw + 20px, 36px)`, maiuscolo tramite
  `.kid-text`. Andika è disegnato per chi impara a leggere: la "a" e la "g" sono a un piano e
  la I maiuscola si distingue dalla l.
- **Titoli:** Cinzel, `--text-title` = `clamp(40px, 4vw + 26px, 64px)`. `IlluminatedTitle` apre il
  titolo con un'iniziale miniata (lettera vermiglia su campo lapis, cornice d'oro). Il corpo del
  titolo si adatta al contenitore (`100cqi` / lunghezza della parola più lunga), così una parola
  non va mai a capo a metà.
- **A mano:** Caveat, solo per il nome sulla pagina del proprietario.
- **Riquadro per l'adulto:** Andika 18px, non maiuscolo. È l'unico testo piccolo del libro.

## Ornamenti (`src/components/ornaments/`)

- `IlluminatedTitle`: titolo con iniziale miniata. Variante `hero` per "magia riuscita!".
- `CornerOrnament`: angolare a girali d'oro, ribaltato con `transform: scale()` sui quattro angoli.
- `Fleuron`: separatore a fiore tra le sezioni.
- `Piumino`: il gufetto mascotte. Mostra l'acquerello `images/ui/piumino.webp` e anima le pose
  `perch` (dondolio), `cheer` (saltello) e `peek`; se l'immagine manca torna al disegno SVG. La
  variante `stamp` è sempre SVG monocromo, per i sigilli.
- `Icon`: set di icone a tratto disegnate per il libro (frecce, altoparlante, stella, chiave,
  clessidra, calendario, lucchetto, spunta, libro, scintilla...). Niente emoji nell'interfaccia,
  tranne 🔊 nei testi della guida.

## Superfici

- **Pagina:** vello con grana SVG e ombra interna verso la costa. Su tablet è centrata, con
  larghezza massima.
- **Copertina:** tela `--bookcloth` con quattro angolari d'oro, un medaglione di vello con Piumino dipinto e il
  titolo in oro sbalzato (con `text-shadow`, non testo a gradiente). Il risguardo interno è lapis.
- **Miniature (illustrazioni):** cornice d'oro doppia. Le proporzioni sono 4:3 per i passi, 16:10
  per le copertine e 16:7 per le intestazioni. Se l'immagine manca, compare una tavola incisa con
  la descrizione.
- **Adesivi:** quello guadagnato è un medaglione d'oro con bordo bianco. Quello da guadagnare è uno
  spazio inciso, tratteggiato in oro spento.
- **Riquadro per l'adulto:** una "glossa" a margine con bordo in oro spento e la chiave su un cerchio
  verde. È chiuso di default.

## Movimento

- **Girata di pagina:** il foglio ruota sul bordo sinistro in 3D, con ombra sul retro e sulla
  pagina sotto. Si attiva con lo swipe o con il tocco sui sigilli.
- **Intro:** polvere d'oro che sale e luce calda. Si salta con un tocco e si vede una volta per
  sessione.
- **Fine magia:** l'adesivo cade come un timbro (scala da 1,9 a 1), poi l'anello d'oro si allarga e
  partono le scintille.
- **Calderone:** il liquido cambia colore a ogni ingrediente giusto. Quello sbagliato rimbalza via
  con una vibrazione leggera.
- **Movimento ridotto:** con `prefers-reduced-motion` tutto diventa dissolvenza, senza rotazioni,
  scintille o rimbalzi.
- Curva standard: `--ease-out` = `cubic-bezier(0.16, 1, 0.3, 1)`.

## Layout

- Si parte dal telefono in verticale. Tablet tra 700 e 768px, a seconda del componente.
  L'elenco degli esercizi va su due colonne solo da 1100px. Desktop = tablet centrato.
- Le aree sicure (`env(safe-area-inset-*)`) sono rispettate su tutti i lati.
- Il nastro segnalibro è sempre in alto a destra (64px). Il primo blocco di ogni pagina lascia
  72px a destra per non finirci sotto.
- I sigilli di navigazione stanno in basso, distanti tra loro, con 🔊 in mezzo.
- Mai scroll orizzontale: lo verifica il test end-to-end su iPhone SE, Pixel 7 e iPad Mini.

## Da evitare

- Testo a gradiente, glassmorphism, griglie di card, ombre sfocate "da app".
- Più di una animazione d'effetto per pagina.
- Simboli di saghe esistenti (scuole, casate, bacchette famose).
- Colori della materia sotto testo lungo, e testo grigio chiaro sul vello.
