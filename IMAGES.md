# Immagini del Grimorio

> File generato da `npm run images:manifest`: non modificarlo a mano.
> Lo stesso elenco, in formato macchina, è in `images.manifest.json`.

Totale: **217** immagini, di cui **0** da fare.
Ogni immagine mancante è sostituita nell’app da una tavola incisa con la descrizione: niente si rompe.

## Guida di stile (vale per tutte le immagini)

Il Grimorio è un **bestiario miniato** per una bambina di 6 anni: pagine di vello, inchiostro
ferro-gallico, rubriche in vermiglio, campi blu lapislazzuli, foglia d'oro. Le illustrazioni sono le
"miniature" dentro queste pagine.

- **Tecnica:** acquerello e inchiostro su carta di vello, contorni a china marroni e morbidi,
  ombre leggere, piccoli tocchi d'oro. Calde e luminose, mai cupe.
- **Palette:** vello `#f1e2bd`, inchiostro `#2b1a10`, vermiglio `#7a1f1f`, lapislazzuli `#1f3a5f`,
  oro `#c9952c`, verde bosco `#2f4a2c`. Il resto in toni naturali e caldi.
- **Inquadratura:** un soggetto chiaro al centro, sfondo semplice e poco dettagliato. Deve leggersi
  bene anche piccola sul telefono.
- **Nessuna scritta:** niente lettere, numeri, etichette o firme dentro l'immagine (il testo lo
  mette l'app). Niente cornici: le disegna l'app.
- **Persone:** una bambina di circa 6 anni vista di spalle o di tre quarti, oppure solo le mani.
  Nessun volto realistico, nessuna somiglianza con persone vere.
- **Riferimenti:** i fogli dei personaggi sono in `assets/reference/` (`piumino.png`,
  `apprendista.png`). Usali sempre, così i personaggi restano uguali in tutto il libro.
- **Mascotte:** Piumino, un gufetto marrone tondo con pancia color crema, grandi occhi rotondi e un
  cappellino a punta blu lapislazzuli con una stellina d'oro. Compare quando il prompt lo nomina.
- **Mondo originale:** nessun riferimento a saghe, scuole, casate, bacchette o incantesimi famosi.
- **Sicurezza (vincolante):** si vedono solo i materiali dell'esercizio. Mai fuoco o fiamme, mai
  liquidi caldi o fumanti, mai coltelli, forbici o attrezzi taglienti, mai palloncini o oggetti
  piccoli in bocca, niente vicino agli occhi. Se l'esercizio è **con un adulto**, nella scena si vedono
  anche le mani di un adulto che aiuta.
- **Formato:** WebP, qualità 80 circa. Le dimensioni sono indicate per ogni immagine; gli adesivi
  hanno lo sfondo trasparente.

## Come aggiungere un’immagine

1. Genera l’immagine seguendo la guida di stile e il prompt della sua scheda.
2. Esportala in WebP alle dimensioni indicate.
3. Salvala nel percorso indicato dentro `public/` (l’icona va invece in `assets/`).
4. Esegui `npm run images:manifest` per aggiornare lo stato in questo file.

## Interfaccia (6)

### `public/images/ui/intro.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1080×1920 (9:16)
- **Contesto:** Sfondo dell’intro animata: l’app ci mette sopra luce e scintille.

```text
Una scrivania di legno scuro di notte, vista dall’alto. Al centro un grosso libro chiuso rilegato in tela rosso scuro con angoli dorati. Una luce calda e dorata arriva da fuori inquadratura, nessuna fiamma visibile. Polvere d’oro che fluttua nell’aria. Molto spazio scuro attorno al libro.
```

### `public/images/ui/cover-closed.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1080×1620 (2:3)
- **Contesto:** Copertina chiusa. Cornice, gufetto e titolo in oro li disegna l’app sopra questa texture.

```text
Texture piena di tela da legatoria rosso scuro (#4a1414), leggermente consumata sui bordi, trama del tessuto visibile, luce morbida dall’alto a sinistra. Nessuna scritta, nessuna cornice, nessun disegno: solo il materiale.
```

### `public/images/ui/cover-open.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1620×1080 (3:2)
- **Contesto:** Interno della copertina, visibile mentre il libro si apre.

```text
Carta marmorizzata da risguardo di libro antico, motivi a pettine in blu lapislazzuli e blu notte con venature d’oro. Nessuna scritta.
```

### `public/images/ui/seal.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Sigillo della pagina “questo libro appartiene a”.

```text
Sigillo di ceralacca rosso vermiglio visto dall’alto, bordo irregolare, al centro impressa in rilievo la sagoma del gufetto Piumino con il cappellino a punta. Sfondo trasparente.
```

### `public/images/ui/parchment.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1024×1024 (1:1)
- **Contesto:** Carta di tutte le pagine, ripetuta a mosaico: deve essere seamless.

```text
Texture di vello chiaro (#f1e2bd), ripetibile senza giunture su tutti i lati, fibre sottili e macchie leggerissime. Molto chiara e uniforme, senza bordi scuri né vignettatura.
```

### `public/images/ui/piumino.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 548×624 (7:8), sfondo trasparente
- **Contesto:** Mascotte nelle prime pagine (copertina, “questo libro appartiene a”, indice, “magia riuscita”). La versione attuale è ritagliata dal foglio di riferimento.

```text
Il gufetto Piumino di fronte, a figura intera, come nel foglio di riferimento assets/reference/piumino.png: tondo e soffice, piume marroni, pancia e faccia color crema, grandi occhi ambra, cappellino a punta blu notte con bordo e stellina d’oro. Sguardo dolce verso chi guarda. Nessuna ombra a terra, sfondo trasparente.
```

## Intestazioni delle materie (7)

### `public/images/y1/pozioni/header.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1600×700 (16:7)
- **Contesto:** Intestazione della materia “pozioni” (primo anno).

```text
Un tavolo da laboratorio magico visto di lato: un piccolo calderone di vetro da cui esce schiuma colorata, vasetti con etichette senza scritte, un cucchiaio di legno. La bambina apprendista, di spalle, mescola con attenzione mentre il gufetto mascotte guarda curioso.
```

### `public/images/y1/incantesimi/header.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1600×700 (16:7)
- **Contesto:** Intestazione della materia “incantesimi” (primo anno).

```text
Un tavolino coperto da un panno di velluto bordeaux, carte da gioco aperte a ventaglio e una moneta dorata che brilla. La bambina apprendista, di spalle, muove le mani come una prestigiatrice; il gufetto mascotte con il cappellino a punta guarda stupito.
```

### `public/images/y1/trasfigurazione/header.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1600×700 (16:7)
- **Contesto:** Intestazione della materia “trasfigurazione” (primo anno).

```text
Uno specchio con la cornice di legno intagliato, accanto pennelli morbidi, una tavolozza di colori per il viso e fogli piegati a ventaglio e a cappello. La bambina apprendista, di lato, guarda il suo riflesso con baffi da gatto; il gufetto mascotte prova un cappellino di carta.
```

### `public/images/y1/erbologia/header.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1600×700 (16:7)
- **Contesto:** Intestazione della materia “erbologia” (primo anno).

```text
Un davanzale soleggiato con bicchieri di vetro pieni di cotone e fagioli germogliati, un vasetto con capelli d'erba, foglie pressate. La bambina apprendista, di spalle, osserva un germoglio; il gufetto mascotte annusa una fogliolina.
```

### `public/images/y1/astronomia/header.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1600×700 (16:7)
- **Contesto:** Intestazione della materia “astronomia” (primo anno).

```text
Una cameretta al buio con costellazioni proiettate sul soffitto da una torcia dietro un cartoncino forato. La bambina apprendista, sdraiata di spalle, indica le stelle; il gufetto mascotte guarda in su con il cappellino storto.
```

### `public/images/y1/creature-magiche/header.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1600×700 (16:7)
- **Contesto:** Intestazione della materia “creature magiche” (primo anno).

```text
Un tappeto di foglie d'autunno con pigne, ghiande, rametti e una piccola creatura fatta di pigna con ali di foglia. La bambina apprendista, di lato, la tiene sul palmo; il gufetto mascotte la saluta con un'ala.
```

### `public/images/y1/volo/header.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1600×700 (16:7)
- **Contesto:** Intestazione della materia “volo” (primo anno).

```text
Un corridoio luminoso dove volano aeroplanini di carta colorati e un cerchio di carta con una cannuccia. La bambina apprendista, di spalle, lancia un aeroplanino; il gufetto mascotte vola accanto con il cappellino che quasi cade.
```

## Copertine degli esercizi (28)

### `public/images/y1/pozioni/vulcano-nel-calderone/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “il vulcano nel calderone” (pozioni), con un adulto: si vedono anche le mani dell’adulto. Usata anche come miniatura quadrata: soggetto al centro.

```text
Un bicchiere di vetro trasformato in calderone magico, appoggiato su un vassoio, da cui trabocca una schiuma viola brillante come un piccolo vulcano. Il gufetto mascotte salta indietro sorpreso, con le piume arruffate. Gocce di schiuma ovunque, atmosfera allegra.
```

### `public/images/y1/pozioni/pozione-cambia-colore/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “la pozione cambia colore” (pozioni), con un adulto: si vedono anche le mani dell’adulto. Usata anche come miniatura quadrata: soggetto al centro.

```text
Tre bicchieri di vetro su un vassoio: uno rosa acceso, uno viola, uno verde-blu, con riflessi luminosi. Il gufetto mascotte li guarda a bocca aperta, le piume che cambiano colore per lo stupore.
```

### `public/images/y1/pozioni/latte-magico/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “il latte magico” (pozioni), con un adulto: si vedono anche le mani dell’adulto. Usata anche come miniatura quadrata: soggetto al centro.

```text
Un piatto bianco pieno di latte dove esplodono vortici di colore rosso, blu e giallo come fuochi d'artificio. Il gufetto mascotte si sporge dal bordo del piatto, incantato.
```

### `public/images/y1/pozioni/fango-che-obbedisce/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “il fango che obbedisce” (pozioni), con un adulto: si vedono anche le mani dell’adulto. Usata anche come miniatura quadrata: soggetto al centro.

```text
Una ciotola di fango bianco e verde lucido; una piccola mano lo colpisce e il fango resta duro come pietra, mentre da un'altra parte cola giù come miele. Il gufetto mascotte guarda perplesso.
```

### `public/images/y1/incantesimi/trovo-la-tua-carta/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “trovo la tua carta” (incantesimi), da sola. Usata anche come miniatura quadrata: soggetto al centro.

```text
Carte da gioco aperte a ventaglio su un panno di velluto bordeaux; una carta brilla di luce dorata. Il gufetto mascotte, con una lente d'ingrandimento, la indica con l'ala.
```

### `public/images/y1/incantesimi/moneta-che-sparisce/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “la moneta che sparisce” (incantesimi), da sola. Usata anche come miniatura quadrata: soggetto al centro.

```text
Un pacchetto di carta strappato da cui escono solo scintille dorate, nessuna moneta. Il gufetto mascotte guarda dentro il pacchetto stupito, le piume ritte.
```

### `public/images/y1/incantesimi/carta-capovolta/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “la carta capovolta” (incantesimi), da sola. Usata anche come miniatura quadrata: soggetto al centro.

```text
Un ventaglio di carte coperte con un'unica carta scoperta al centro che brilla d'oro. Il gufetto mascotte è a testa in giù appeso a un ramo, come la carta.
```

### `public/images/y1/incantesimi/rosse-e-nere-obbedienti/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “rosse e nere obbedienti” (incantesimi), da sola. Usata anche come miniatura quadrata: soggetto al centro.

```text
Due mucchietti di carte, uno rosso e uno nero, con una carta rossa che salta fuori dal mucchio nero come un pesce. Il gufetto mascotte la indica ridendo.
```

### `public/images/y1/trasfigurazione/diventa-un-gatto/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “diventa un gatto” (trasfigurazione), con un adulto: si vedono anche le mani dell’adulto. Usata anche come miniatura quadrata: soggetto al centro.

```text
Il viso di una bambina, visto di lato e solo in parte, con il naso rosa e i baffi da gatto dipinti sulle guance; fa una zampetta con la mano. Il gufetto mascotte ha baffi disegnati anche lui.
```

### `public/images/y1/trasfigurazione/diventa-un-gufo/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “diventa un gufo” (trasfigurazione), con un adulto: si vedono anche le mani dell’adulto. Usata anche come miniatura quadrata: soggetto al centro.

```text
Una bambina vista di lato con piume marroni e bianche dipinte su fronte e guance e un piccolo becco arancione sul naso; accanto il gufetto mascotte, uguale a lei, con il cappellino a punta.
```

### `public/images/y1/trasfigurazione/cappello-da-mago/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “il cappello da maga” (trasfigurazione), da sola. Usata anche come miniatura quadrata: soggetto al centro.

```text
Un cappello di carta decorato con stelle e lune disegnate, appoggiato su una pila di libri; il gufetto mascotte ne indossa uno uguale ma minuscolo.
```

### `public/images/y1/trasfigurazione/ventaglio-magico/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “il ventaglio magico” (trasfigurazione), da sola. Usata anche come miniatura quadrata: soggetto al centro.

```text
Un ventaglio di carta colorato con disegni di stelle, aperto come una coda di pavone; il gufetto mascotte si fa vento con le piume arruffate.
```

### `public/images/y1/erbologia/fagiolo-magico/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “il fagiolo magico” (erbologia), con un adulto: si vedono anche le mani dell’adulto. Usata anche come miniatura quadrata: soggetto al centro.

```text
Un bicchiere di vetro pieno di cotone bianco con un fagiolo da cui escono una radice e un germoglio verde con due foglioline, su un davanzale soleggiato. Il gufetto mascotte lo innaffia con un minuscolo annaffiatoio.
```

### `public/images/y1/erbologia/testa-d-erba/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “la testa d'erba” (erbologia), con un adulto: si vedono anche le mani dell’adulto. Usata anche come miniatura quadrata: soggetto al centro.

```text
Un vasetto di yogurt con una faccia buffa disegnata e una chioma folta di germogli verdi come capelli spettinati. Il gufetto mascotte gli fa la riga con un pettinino.
```

### `public/images/y1/erbologia/sedano-arcobaleno/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “il sedano arcobaleno” (erbologia), con un adulto: si vedono anche le mani dell’adulto. Usata anche come miniatura quadrata: soggetto al centro.

```text
Due gambi di sedano in bicchieri di acqua rossa e blu, con le foglie in cima tinte di rosso e di blu. Il gufetto mascotte guarda attraverso un gambo come un cannocchiale.
```

### `public/images/y1/erbologia/erbario-magico/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “l'erbario magico” (erbologia), da sola. Usata anche come miniatura quadrata: soggetto al centro.

```text
Un quaderno aperto con foglie d'autunno e fiorellini pressati incollati in pagina, accanto una lente d'ingrandimento. Il gufetto mascotte tiene una foglia di quercia come un ombrello.
```

### `public/images/y1/astronomia/stelle-sul-soffitto/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “le stelle sul soffitto” (astronomia), con un adulto: si vedono anche le mani dell’adulto. Usata anche come miniatura quadrata: soggetto al centro.

```text
Una cameretta al buio con costellazioni luminose proiettate sul soffitto; la bambina apprendista, sdraiata di spalle sul letto, tiene una torcia dietro un cartoncino forato. Il gufetto mascotte indica le stelle.
```

### `public/images/y1/astronomia/facce-della-luna/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “le facce della luna” (astronomia), con un adulto: si vedono anche le mani dell’adulto. Usata anche come miniatura quadrata: soggetto al centro.

```text
Una palla bianca illuminata a metà da una torcia in una stanza buia, con le fasi della luna disegnate in fila sopra come un arco. Il gufetto mascotte tiene una minuscola luna.
```

### `public/images/y1/astronomia/diario-della-luna/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “il diario della luna” (astronomia), con un adulto: si vedono anche le mani dell’adulto. Usata anche come miniatura quadrata: soggetto al centro.

```text
Un quaderno aperto con cinque disegni della luna in fila, da falce a luna piena, fatti a matita da una bambina; dalla finestra si vede la luna vera. Il gufetto mascotte la saluta.
```

### `public/images/y1/astronomia/la-mia-costellazione/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “la mia costellazione” (astronomia), da sola. Usata anche come miniatura quadrata: soggetto al centro.

```text
Un cartoncino blu notte con stelline argentate unite da linee di gesso a formare un gatto con le ali. Il gufetto mascotte aggiunge l'ultima stellina.
```

### `public/images/y1/creature-magiche/creatura-di-pigna/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “la creatura di pigna” (creature magiche), da sola. Usata anche come miniatura quadrata: soggetto al centro.

```text
Una creatura fatta con una pigna, ali di foglie rosse, zampette di rametti e un musetto di plastilina, su un muschio verde. Il gufetto mascotte le stringe la zampa.
```

### `public/images/y1/creature-magiche/riccio-di-foglie/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “il riccio di foglie” (creature magiche), da sola. Usata anche come miniatura quadrata: soggetto al centro.

```text
Un collage di un riccio con aculei di foglie d'autunno rosse, gialle e marroni su un foglio bianco; il gufetto mascotte gli porta una mela piccola.
```

### `public/images/y1/creature-magiche/caccia-alle-orme/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “la caccia alle orme” (creature magiche), con un adulto: si vedono anche le mani dell’adulto. Usata anche come miniatura quadrata: soggetto al centro.

```text
Un corridoio di casa con orme di carta a tre dita in fila sul pavimento che girano dietro un angolo; la bambina apprendista, di spalle, le segue con una lente. Il gufetto mascotte vola davanti.
```

### `public/images/y1/creature-magiche/casetta-per-creature/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “la casetta per creature” (creature magiche), da sola. Usata anche come miniatura quadrata: soggetto al centro.

```text
Una scatola da scarpe trasformata in casetta, con porta e finestre disegnate, un lettino di cotone e foglie, e dentro la creatura di pigna. Il gufetto mascotte bussa alla porta.
```

### `public/images/y1/volo/aeroplanino-magico/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “l'aeroplanino magico” (volo), da sola. Usata anche come miniatura quadrata: soggetto al centro.

```text
Un aeroplanino di carta decorato con stelle che vola sopra un tavolo lasciando una scia dorata; il gufetto mascotte ci è seduto sopra come un pilota.
```

### `public/images/y1/volo/gara-di-volo/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “la gara di volo” (volo), con un adulto: si vedono anche le mani dell’adulto. Usata anche come miniatura quadrata: soggetto al centro.

```text
Due aeroplanini di carta colorati in volo uno accanto all'altro sopra una linea di partenza di nastro adesivo; il gufetto mascotte sventola una bandierina senza scritte.
```

### `public/images/y1/volo/scopa-di-carta/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “la scopa di carta” (volo), da sola. Usata anche come miniatura quadrata: soggetto al centro.

```text
Una scopa di carta con manico arrotolato e saggina di strisce colorate, appoggiata a una parete; il gufetto mascotte ci è seduto sopra con il cappellino al vento.
```

### `public/images/y1/volo/cerchio-volante/cover.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×750 (16:10)
- **Contesto:** Copertina di “il cerchio volante” (volo), da sola. Usata anche come miniatura quadrata: soggetto al centro.

```text
Una cannuccia con un anello di carta grande dietro e uno piccolo davanti che plana nell'aria con una scia dorata; il gufetto mascotte lo insegue in volo.
```

## Passi degli esercizi (147)

### `public/images/y1/pozioni/vulcano-nel-calderone/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il vulcano nel calderone”, passo 1 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “metti il calderone in mezzo al vassoio. il vassoio protegge il tavolo.”

```text
Vista dall'alto di un tavolo di legno. Le mani di una bambina appoggiano un bicchiere di vetro vuoto esattamente al centro di un vassoio con il bordo. Il gufetto mascotte, seduto sul bordo del vassoio, indica il centro con un'ala.
```

### `public/images/y1/pozioni/vulcano-nel-calderone/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il vulcano nel calderone”, passo 2 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “metti due cucchiaini di bicarbonato nel calderone. è una polvere bianca.”

```text
Primo piano: la mano di una bambina tiene un cucchiaino colmo di polvere bianca e la fa cadere dentro il bicchiere di vetro sul vassoio. Una piccola nuvoletta di polvere. Accanto, una scatola di cartone senza scritte.
```

### `public/images/y1/pozioni/vulcano-nel-calderone/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il vulcano nel calderone”, passo 3 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “aggiungi qualche goccia di colorante. scegli il tuo colore magico!”

```text
Primo piano: le dita di una bambina stringono una boccetta e fanno cadere tre gocce viola dentro il bicchiere con la polvere bianca. Il gufetto mascotte osserva da vicino, con gli occhi spalancati per la curiosità.
```

### `public/images/y1/pozioni/vulcano-nel-calderone/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il vulcano nel calderone”, passo 4 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “chiedi all'adulto di versare l'aceto con te. versate tutto insieme!”

```text
Una mano adulta e una mano di bambina tengono insieme una caraffa trasparente e versano un liquido chiaro nel bicchiere sul vassoio. Le prime bollicine colorate cominciano a salire.
```

### `public/images/y1/pozioni/vulcano-nel-calderone/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il vulcano nel calderone”, passo 5 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “di' la formula: bollibollus! guarda la pozione che sale e trabocca!”

```text
La bambina apprendista, vista di lato, alza le braccia con gioia mentre una schiuma viola sale dal bicchiere e scende sul vassoio come la lava di un vulcano. Il gufetto mascotte applaude con le ali. Piccole scintille dorate nell'aria.
```

### `public/images/y1/pozioni/pozione-cambia-colore/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la pozione cambia colore”, passo 1 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “versa un po' di pozione viola in ogni bicchiere. sono tre calderoni.”

```text
Vista dall'alto: le mani di una bambina versano un liquido viola da una caraffa in tre bicchieri trasparenti allineati su un vassoio con il bordo.
```

### `public/images/y1/pozioni/pozione-cambia-colore/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la pozione cambia colore”, passo 2 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “nel primo bicchiere metti un cucchiaino di aceto. guarda: diventa rosa!”

```text
Primo piano: la mano di una bambina, guidata da una mano adulta, versa un cucchiaino di liquido chiaro nel primo bicchiere; il viola si trasforma in un rosa brillante con piccoli vortici.
```

### `public/images/y1/pozioni/pozione-cambia-colore/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la pozione cambia colore”, passo 3 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “nel secondo metti un cucchiaino di bicarbonato. mescola piano. diventa verde!”

```text
Primo piano: la mano di una bambina fa cadere polvere bianca dal cucchiaino nel secondo bicchiere e mescola; il liquido viola diventa verde-blu.
```

### `public/images/y1/pozioni/pozione-cambia-colore/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la pozione cambia colore”, passo 4 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “il terzo bicchiere resta viola. serve per fare il confronto.”

```text
Tre bicchieri in fila sul vassoio: rosa, viola, verde-blu. Il gufetto mascotte indica con l'ala quello viola al centro, con aria da scienziato.
```

### `public/images/y1/pozioni/pozione-cambia-colore/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la pozione cambia colore”, passo 5 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “di' la formula: bollibollus! tre colori da una sola pozione!”

```text
La bambina apprendista, vista di lato, alza le braccia felice davanti ai tre bicchieri colorati. Scintille dorate nell'aria, il gufetto mascotte applaude.
```

### `public/images/y1/pozioni/latte-magico/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il latte magico”, passo 1 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “versa il latte nel piatto. basta coprire il fondo.”

```text
Le mani di una bambina versano latte bianco da una piccola caraffa in un piatto fondo appoggiato su un vassoio.
```

### `public/images/y1/pozioni/latte-magico/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il latte magico”, passo 2 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “metti gocce di colore al centro del latte. una goccia per colore.”

```text
Vista dall'alto: gocce rosse, blu e gialle galleggiano vicine al centro del latte bianco nel piatto; la mano della bambina tiene una boccetta.
```

### `public/images/y1/pozioni/latte-magico/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il latte magico”, passo 3 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “l'adulto mette un goccio di detersivo sul bastoncino.”

```text
Primo piano: una mano adulta fa cadere una goccia di detersivo sulla punta di un bastoncino cotonato tenuto dalla bambina.
```

### `public/images/y1/pozioni/latte-magico/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il latte magico”, passo 4 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “tocca il centro con il bastoncino. conta fino a tre. i colori scappano e danzano!”

```text
La mano della bambina tocca il centro del latte con il bastoncino: i colori scappano verso il bordo in vortici e spirali. Il gufetto mascotte salta indietro sorpreso.
```

### `public/images/y1/pozioni/latte-magico/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il latte magico”, passo 5 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “di' la formula: bollibollus! tocca un altro punto e guarda ancora.”

```text
Il piatto è un vortice di colori mescolati come un dipinto. La bambina apprendista, di lato, ride; scintille dorate intorno.
```

### `public/images/y1/pozioni/fango-che-obbedisce/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il fango che obbedisce”, passo 1 di 6, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “metti quattro cucchiai di amido nella ciotola. è morbido come neve.”

```text
Le mani di una bambina versano cucchiaiate di polvere bianca in una ciotola larga su un vassoio. La polvere fa una piccola montagnola morbida.
```

### `public/images/y1/pozioni/fango-che-obbedisce/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il fango che obbedisce”, passo 2 di 6, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “l'adulto aggiunge l'acqua piano piano. tu mescola con il cucchiaio.”

```text
Una mano adulta versa un filo d'acqua nella ciotola mentre la bambina mescola con un cucchiaio; si forma una crema densa.
```

### `public/images/y1/pozioni/fango-che-obbedisce/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il fango che obbedisce”, passo 3 di 6, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “colpisci il fango con un dito, veloce. è duro come pietra!”

```text
Primo piano: il dito della bambina picchietta veloce sulla superficie del fango, che resta liscia e dura. Il gufetto mascotte bussa anche lui con l'ala.
```

### `public/images/y1/pozioni/fango-che-obbedisce/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il fango che obbedisce”, passo 4 di 6, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “ora infila il dito piano piano. diventa liquido!”

```text
Primo piano: il dito della bambina affonda lentamente nel fango come se fosse acqua.
```

### `public/images/y1/pozioni/fango-che-obbedisce/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il fango che obbedisce”, passo 5 di 6, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “prendine un po' in mano e stringi forte. poi apri la mano: cola via!”

```text
La mano della bambina si apre e il fango, prima stretto a palla, cola giù tra le dita come miele dentro la ciotola.
```

### `public/images/y1/pozioni/fango-che-obbedisce/step-06.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il fango che obbedisce”, passo 6 di 6, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “di' la formula: bollibollus! il fango obbedisce a chi è gentile.”

```text
La bambina apprendista, vista di lato, mostra le mani impiastricciate ridendo; il gufetto mascotte ha una macchiolina di fango sul cappellino.
```

### `public/images/y1/incantesimi/trovo-la-tua-carta/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “trovo la tua carta”, passo 1 di 7, da sola. Testo del passo: “mescola il mazzo. poi guarda di nascosto l'ultima carta in fondo.”

```text
Le mani di una bambina tengono un mazzo di carte coperto e lo inclinano appena per sbirciare la carta in fondo. Il gufetto mascotte si copre il becco con l'ala per non dire nulla.
```

### `public/images/y1/incantesimi/trovo-la-tua-carta/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “trovo la tua carta”, passo 2 di 7, da sola. Testo del passo: “quella è la tua carta spia. ricordala bene e non dirla a nessuno.”

```text
Primo piano di una carta da gioco in fondo al mazzo che brilla di una luce dorata segreta.
```

### `public/images/y1/incantesimi/trovo-la-tua-carta/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “trovo la tua carta”, passo 3 di 7, da sola. Testo del passo: “apri le carte a ventaglio. l'amico ne sceglie una e la guarda.”

```text
Le mani della bambina aprono le carte a ventaglio; una mano adulta ne sfila una.
```

### `public/images/y1/incantesimi/trovo-la-tua-carta/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “trovo la tua carta”, passo 4 di 7, da sola. Testo del passo: “l'amico mette la sua carta sopra il mazzo.”

```text
Una mano adulta appoggia una carta coperta in cima al mazzo tenuto dalla bambina.
```

### `public/images/y1/incantesimi/trovo-la-tua-carta/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “trovo la tua carta”, passo 5 di 7, da sola. Testo del passo: “prendi la metà di sotto del mazzo. mettila sopra.”

```text
Le mani della bambina sollevano la metà inferiore del mazzo e la mettono sopra l'altra metà.
```

### `public/images/y1/incantesimi/trovo-la-tua-carta/step-06.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “trovo la tua carta”, passo 6 di 7, da sola. Testo del passo: “gira le carte una alla volta. la carta dopo la spia è quella dell'amico!”

```text
Carte scoperte in fila sul panno; la bambina indica la carta subito dopo quella che brilla. Il gufetto mascotte strizza l'ala complice.
```

### `public/images/y1/incantesimi/trovo-la-tua-carta/step-07.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “trovo la tua carta”, passo 7 di 7, da sola. Testo del passo: “di' la formula: sbrilluccicus! e mostra la carta.”

```text
La bambina apprendista, vista di lato, solleva trionfante una carta; scintille dorate tutto intorno.
```

### `public/images/y1/incantesimi/moneta-che-sparisce/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la moneta che sparisce”, passo 1 di 6, da sola. Testo del passo: “metti la moneta al centro del foglio.”

```text
Vista dall'alto: la mano di una bambina appoggia una moneta dorata al centro di un foglio quadrato su un tavolo.
```

### `public/images/y1/incantesimi/moneta-che-sparisce/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la moneta che sparisce”, passo 2 di 6, da sola. Testo del passo: “piega il foglio dal basso, sopra la moneta. lascia spazio in alto.”

```text
Le mani della bambina piegano il lato inferiore del foglio verso l'alto, coprendo la moneta.
```

### `public/images/y1/incantesimi/moneta-che-sparisce/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la moneta che sparisce”, passo 3 di 6, da sola. Testo del passo: “piega dietro il lato destro. poi piega dietro il lato sinistro.”

```text
Le mani della bambina piegano all'indietro i lati destro e sinistro del foglio.
```

### `public/images/y1/incantesimi/moneta-che-sparisce/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la moneta che sparisce”, passo 4 di 6, da sola. Testo del passo: “piega dietro anche la parte di sopra. sembra un pacchetto chiuso.”

```text
Le mani della bambina tengono un piccolo pacchetto di carta ben chiuso.
```

### `public/images/y1/incantesimi/moneta-che-sparisce/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la moneta che sparisce”, passo 5 di 6, da sola. Testo del passo: “segreto: il pacchetto ha una porticina in alto. giralo e la moneta scivola in mano.”

```text
Vista segreta da sotto: la moneta scivola fuori dal pacchetto capovolto dentro le dita della bambina. Il gufetto mascotte sorride con l'ala sul becco.
```

### `public/images/y1/incantesimi/moneta-che-sparisce/step-06.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la moneta che sparisce”, passo 6 di 6, da sola. Testo del passo: “tieni la moneta nascosta. di' sbrilluccicus! e strappa il pacchetto: è vuoto!”

```text
La bambina apprendista, vista di lato, strappa il pacchetto di carta e mostra che è vuoto; scintille dorate escono dalla carta.
```

### `public/images/y1/incantesimi/carta-capovolta/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la carta capovolta”, passo 1 di 6, da sola. Testo del passo: “prima della magia gira a faccia in su l'ultima carta in fondo.”

```text
Le mani della bambina, di nascosto sotto il tavolo, girano a faccia in su l'ultima carta del mazzo.
```

### `public/images/y1/incantesimi/carta-capovolta/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la carta capovolta”, passo 2 di 6, da sola. Testo del passo: “apri solo le carte di sopra. l'amico ne sceglie una e la guarda.”

```text
Le mani della bambina aprono a ventaglio la parte alta del mazzo; una mano adulta sfila una carta.
```

### `public/images/y1/incantesimi/carta-capovolta/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la carta capovolta”, passo 3 di 6, da sola. Testo del passo: “mentre l'amico guarda la carta, gira tutto il mazzo di nascosto.”

```text
Le mani della bambina capovolgono il mazzo sotto il bordo del tavolo, mentre di fronte qualcuno guarda la sua carta.
```

### `public/images/y1/incantesimi/carta-capovolta/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la carta capovolta”, passo 4 di 6, da sola. Testo del passo: “l'amico rimette la sua carta nel mazzo, a faccia in giù.”

```text
Una mano adulta infila una carta coperta nel mezzo del mazzo tenuto dalla bambina.
```

### `public/images/y1/incantesimi/carta-capovolta/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la carta capovolta”, passo 5 di 6, da sola. Testo del passo: “metti il mazzo dietro la schiena. gira la carta di sopra.”

```text
La bambina, vista da dietro, tiene il mazzo dietro la schiena e gira la carta in cima. Il gufetto mascotte la copre con le ali.
```

### `public/images/y1/incantesimi/carta-capovolta/step-06.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la carta capovolta”, passo 6 di 6, da sola. Testo del passo: “di' sbrilluccicus! e apri le carte. una sola è capovolta: la sua!”

```text
Un ventaglio di carte coperte con una sola carta scoperta che brilla; la bambina apprendista la indica felice.
```

### `public/images/y1/incantesimi/rosse-e-nere-obbedienti/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “rosse e nere obbedienti”, passo 1 di 5, da sola. Testo del passo: “prima della magia dividi le carte: rosse sopra, nere sotto.”

```text
Le mani di una bambina separano le carte rosse da quelle nere in due mucchietti, poi li impilano.
```

### `public/images/y1/incantesimi/rosse-e-nere-obbedienti/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “rosse e nere obbedienti”, passo 2 di 5, da sola. Testo del passo: “apri a ventaglio le carte di sopra. l'amico ne prende una.”

```text
Le mani della bambina aprono a ventaglio la metà superiore del mazzo; una mano adulta prende una carta.
```

### `public/images/y1/incantesimi/rosse-e-nere-obbedienti/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “rosse e nere obbedienti”, passo 3 di 5, da sola. Testo del passo: “apri ora le carte di sotto. l'amico ci infila la sua carta.”

```text
La bambina apre a ventaglio la parte bassa del mazzo; la mano adulta ci infila la sua carta coperta.
```

### `public/images/y1/incantesimi/rosse-e-nere-obbedienti/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “rosse e nere obbedienti”, passo 4 di 5, da sola. Testo del passo: “guarda le carte, ma non farle vedere. l'unica rossa tra le nere è la sua!”

```text
La bambina, di lato, guarda le carte vicino al petto: tra tante carte nere ne spunta una rossa che brilla.
```

### `public/images/y1/incantesimi/rosse-e-nere-obbedienti/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “rosse e nere obbedienti”, passo 5 di 5, da sola. Testo del passo: “di' sbrilluccicus! e mostra la carta.”

```text
La bambina apprendista solleva una carta rossa con aria trionfante; il gufetto mascotte applaude e perde il cappellino.
```

### `public/images/y1/trasfigurazione/diventa-un-gatto/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “diventa un gatto”, passo 1 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “siediti davanti allo specchio. l'adulto ti raccoglie i capelli.”

```text
Una bambina, vista di spalle, è seduta davanti a uno specchio; una mano adulta le raccoglie i capelli con una fascia.
```

### `public/images/y1/trasfigurazione/diventa-un-gatto/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “diventa un gatto”, passo 2 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “l'adulto colora di rosa la punta del naso. sei un musetto!”

```text
Una mano adulta con un pennello morbido colora di rosa la punta del naso della bambina, vista di profilo.
```

### `public/images/y1/trasfigurazione/diventa-un-gatto/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “diventa un gatto”, passo 3 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “ora tre baffi su ogni guancia. stai ferma come una statua!”

```text
Profilo della bambina mentre un pennello disegna tre baffi sottili sulla guancia. Il gufetto mascotte la imita immobile.
```

### `public/images/y1/trasfigurazione/diventa-un-gatto/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “diventa un gatto”, passo 4 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “una piccola macchia scura sotto il naso. il gatto è pronto!”

```text
La bambina, di lato, si guarda allo specchio con il naso rosa e i baffi; sorride.
```

### `public/images/y1/trasfigurazione/diventa-un-gatto/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “diventa un gatto”, passo 5 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “di' la formula: miaoformis! fai le fusa e un bel miao!”

```text
La bambina apprendista, di lato, fa la zampetta da gatto con la mano e miagola; scintille dorate intorno, il gufetto mascotte ride.
```

### `public/images/y1/trasfigurazione/diventa-un-gufo/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “diventa un gufo”, passo 1 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “siediti davanti allo specchio. stai ferma come un gufo sul ramo.”

```text
Una bambina, vista di spalle, è seduta composta davanti a uno specchio. Il gufetto mascotte è appollaiato sulla cornice.
```

### `public/images/y1/trasfigurazione/diventa-un-gufo/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “diventa un gufo”, passo 2 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “l'adulto dipinge piume marroni sulla fronte.”

```text
Una mano adulta con un pennello dipinge piccole "v" marroni sulla fronte della bambina, vista di profilo.
```

### `public/images/y1/trasfigurazione/diventa-un-gufo/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “diventa un gufo”, passo 3 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “poi tante piume sulle guance, una sotto l'altra.”

```text
Profilo della bambina: il pennello dipinge piume marroni e bianche sulla guancia, una sotto l'altra come tegole.
```

### `public/images/y1/trasfigurazione/diventa-un-gufo/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “diventa un gufo”, passo 4 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “un piccolo becco arancione sulla punta del naso.”

```text
Primo piano di profilo: un pennello colora un piccolo triangolo arancione sulla punta del naso della bambina.
```

### `public/images/y1/trasfigurazione/diventa-un-gufo/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “diventa un gufo”, passo 5 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “di' la formula: miaoformis! gira piano la testa e fai uh uh!”

```text
La bambina apprendista, di lato, gira la testa come un gufo; il gufetto mascotte fa lo stesso. Scintille dorate.
```

### `public/images/y1/trasfigurazione/cappello-da-mago/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il cappello da maga”, passo 1 di 5, da sola. Testo del passo: “prendi il foglio grande. piegalo a metà, dall'alto verso il basso.”

```text
Le mani di una bambina piegano a metà un grande foglio su un tavolo, passando il dito sulla piega.
```

### `public/images/y1/trasfigurazione/cappello-da-mago/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il cappello da maga”, passo 2 di 5, da sola. Testo del passo: “piega i due angoli di sopra verso il centro. fanno un tetto.”

```text
Le mani della bambina piegano i due angoli superiori verso il centro, formando un triangolo come un tetto.
```

### `public/images/y1/trasfigurazione/cappello-da-mago/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il cappello da maga”, passo 3 di 5, da sola. Testo del passo: “piega in su la striscia di sotto. gira il foglio e fai lo stesso.”

```text
Le mani della bambina piegano verso l'alto la striscia in fondo al foglio, a formare la tesa del cappello.
```

### `public/images/y1/trasfigurazione/cappello-da-mago/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il cappello da maga”, passo 4 di 5, da sola. Testo del passo: “decora il cappello con stelle e lune.”

```text
Il cappello di carta sul tavolo; la mano della bambina disegna stelle e lune con un pennarello. Il gufetto mascotte attacca una stellina.
```

### `public/images/y1/trasfigurazione/cappello-da-mago/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il cappello da maga”, passo 5 di 5, da sola. Testo del passo: “apri il cappello e mettilo in testa. miaoformis! sei una maga!”

```text
La bambina apprendista, vista di lato, indossa il cappello di carta decorato e alza un braccio; scintille dorate.
```

### `public/images/y1/trasfigurazione/ventaglio-magico/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il ventaglio magico”, passo 1 di 5, da sola. Testo del passo: “decora il foglio con disegni magici: stelle, lune, gufi.”

```text
Vista dall'alto: la mano di una bambina disegna stelle e lune colorate su un foglio.
```

### `public/images/y1/trasfigurazione/ventaglio-magico/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il ventaglio magico”, passo 2 di 5, da sola. Testo del passo: “piega il bordo in su, una striscia stretta. poi gira il foglio.”

```text
Le mani della bambina piegano una striscia stretta lungo il bordo del foglio.
```

### `public/images/y1/trasfigurazione/ventaglio-magico/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il ventaglio magico”, passo 3 di 5, da sola. Testo del passo: “piega ancora una striscia. avanti e indietro, come una fisarmonica.”

```text
Le mani della bambina piegano il foglio avanti e indietro a fisarmonica; il gufetto mascotte suona una piccola fisarmonica.
```

### `public/images/y1/trasfigurazione/ventaglio-magico/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il ventaglio magico”, passo 4 di 5, da sola. Testo del passo: “stringi il fondo con il nastro adesivo. apri la parte di sopra.”

```text
Le mani della bambina stringono un'estremità delle pieghe e la fermano con il nastro adesivo; l'altra estremità si apre.
```

### `public/images/y1/trasfigurazione/ventaglio-magico/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il ventaglio magico”, passo 5 di 5, da sola. Testo del passo: “di' la formula: miaoformis! il foglio è diventato un ventaglio!”

```text
La bambina apprendista, di lato, si fa vento con il ventaglio colorato; i capelli svolazzano, scintille dorate.
```

### `public/images/y1/erbologia/fagiolo-magico/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il fagiolo magico”, passo 1 di 7, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “metti il cotone nel bicchiere. l'adulto lo bagna con un po' d'acqua.”

```text
Le mani di una bambina infilano batuffoli di cotone in un bicchiere trasparente; una mano adulta li bagna con poca acqua.
```

### `public/images/y1/erbologia/fagiolo-magico/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il fagiolo magico”, passo 2 di 7, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “infila il fagiolo tra il cotone e il vetro. così lo vedi bene.”

```text
Primo piano: le dita della bambina spingono un fagiolo tra il cotone e la parete di vetro del bicchiere.
```

### `public/images/y1/erbologia/fagiolo-magico/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il fagiolo magico”, passo 3 di 7, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “metti il bicchiere vicino alla finestra. di' la formula: germoglius!”

```text
Il bicchiere con il fagiolo sul davanzale di una finestra luminosa; la bambina, di spalle, lo guarda; il gufetto mascotte fa la formula con le ali.
```

### `public/images/y1/erbologia/fagiolo-magico/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il fagiolo magico”, passo 4 di 7, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “il fagiolo si apre! esce una piccola radice bianca.”

```text
Primo piano attraverso il vetro: il fagiolo si è spaccato e ne esce una radichetta bianca.
```

### `public/images/y1/erbologia/fagiolo-magico/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il fagiolo magico”, passo 5 di 7, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “la radice scende giù. un germoglio sale verso la luce.”

```text
Attraverso il vetro: la radice scende nel cotone mentre un germoglio verde e ricurvo sale verso l'alto.
```

### `public/images/y1/erbologia/fagiolo-magico/step-06.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il fagiolo magico”, passo 6 di 7, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “spuntano le prime foglie verdi. il cotone deve restare umido.”

```text
Il germoglio ha aperto due foglioline verdi sopra il bordo del bicchiere; il gufetto mascotte le misura con un righello.
```

### `public/images/y1/erbologia/fagiolo-magico/step-07.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il fagiolo magico”, passo 7 di 7, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “la pianta è alta! l'adulto ti aiuta a metterla in un vaso.”

```text
Le mani della bambina e di un adulto trapiantano insieme la piantina di fagiolo in un vaso di terra.
```

### `public/images/y1/erbologia/testa-d-erba/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la testa d'erba”, passo 1 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “disegna una faccia buffa sul vasetto di yogurt.”

```text
Le mani di una bambina disegnano una faccia buffa sorridente su un vasetto di yogurt con i pennarelli.
```

### `public/images/y1/erbologia/testa-d-erba/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la testa d'erba”, passo 2 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “metti il cotone dentro. l'adulto lo bagna con l'acqua.”

```text
Le mani della bambina premono il cotone nel vasetto; una mano adulta lo bagna con poca acqua.
```

### `public/images/y1/erbologia/testa-d-erba/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la testa d'erba”, passo 3 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “spargi pochi semi sopra il cotone. bastano due pizzichi.”

```text
Primo piano: le dita della bambina spargono minuscoli semi sul cotone bianco.
```

### `public/images/y1/erbologia/testa-d-erba/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la testa d'erba”, passo 4 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “di' la formula: germoglius! metti il vasetto alla luce.”

```text
Il vasetto con la faccia disegnata sul davanzale soleggiato; il gufetto mascotte lancia polvere dorata sopra.
```

### `public/images/y1/erbologia/testa-d-erba/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la testa d'erba”, passo 5 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “dopo pochi giorni la testa ha i capelli verdi! puoi pettinarli.”

```text
Il vasetto ha una chioma verde di germogli; la mano della bambina li accarezza ridendo.
```

### `public/images/y1/erbologia/sedano-arcobaleno/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il sedano arcobaleno”, passo 1 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “l'adulto riempie due bicchieri d'acqua. aggiungi tante gocce di colore.”

```text
Le mani di una bambina fanno cadere molte gocce rosse in un bicchiere e blu nell'altro; l'acqua si colora.
```

### `public/images/y1/erbologia/sedano-arcobaleno/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il sedano arcobaleno”, passo 2 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “metti un gambo di sedano in ogni bicchiere. le foglie in alto.”

```text
Le mani della bambina infilano un gambo di sedano in ogni bicchiere, foglie verso l'alto.
```

### `public/images/y1/erbologia/sedano-arcobaleno/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il sedano arcobaleno”, passo 3 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “di' la formula: germoglius! ora aspetta fino a domani.”

```text
I due bicchieri con il sedano sul tavolo di cucina alla sera; il gufetto mascotte dorme accanto con il cappellino calato.
```

### `public/images/y1/erbologia/sedano-arcobaleno/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il sedano arcobaleno”, passo 4 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “guarda le foglie: sono colorate! il sedano ha tirato su il colore.”

```text
Primo piano delle foglie di sedano con i bordi tinti di rosso e di blu; la bambina, di lato, le guarda stupita.
```

### `public/images/y1/erbologia/sedano-arcobaleno/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il sedano arcobaleno”, passo 5 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “l'adulto spezza il gambo. vedi i tubicini colorati dentro?”

```text
Primo piano: due mani adulte hanno spezzato un gambo di sedano; nella sezione si vedono puntini rossi in fila. Il dito della bambina li indica.
```

### `public/images/y1/erbologia/erbario-magico/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “l'erbario magico”, passo 1 di 5, da sola. Testo del passo: “raccogli foglie e fiori caduti a terra. scegli i più belli.”

```text
La mano di una bambina raccoglie una foglia rossa da un prato d'autunno; un cestino con altre foglie accanto.
```

### `public/images/y1/erbologia/erbario-magico/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “l'erbario magico”, passo 2 di 5, da sola. Testo del passo: “mettili tra due fogli di carta da cucina.”

```text
Le mani della bambina sistemano foglie e fiori su un foglio di carta da cucina e li coprono con un altro.
```

### `public/images/y1/erbologia/erbario-magico/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “l'erbario magico”, passo 3 di 5, da sola. Testo del passo: “chiudili dentro un libro pesante. sopra metti altri libri.”

```text
Le mani della bambina chiudono un grosso libro e ci impilano sopra altri libri; il gufetto mascotte si siede in cima.
```

### `public/images/y1/erbologia/erbario-magico/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “l'erbario magico”, passo 4 di 5, da sola. Testo del passo: “di' la formula: germoglius! aspetta una settimana.”

```text
Una pila di libri su uno scaffale accanto a un calendario senza scritte con sette crocette disegnate.
```

### `public/images/y1/erbologia/erbario-magico/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “l'erbario magico”, passo 5 di 5, da sola. Testo del passo: “incolla le foglie su un foglio. ecco il tuo erbario!”

```text
Le mani della bambina incollano foglie piatte e colorate su un cartoncino; il gufetto mascotte le guarda con la lente.
```

### `public/images/y1/astronomia/stelle-sul-soffitto/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “le stelle sul soffitto”, passo 1 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “scegli una costellazione. l'adulto la disegna sul cartoncino.”

```text
Un cartoncino nero con sette puntini bianchi disegnati a forma di carro; la mano della bambina li indica.
```

### `public/images/y1/astronomia/stelle-sul-soffitto/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “le stelle sul soffitto”, passo 2 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “l'adulto fa un buco per ogni stella con la matita.”

```text
Una mano adulta preme la punta di una matita nel cartoncino appoggiato su un panetto di plastilina; la bambina guarda.
```

### `public/images/y1/astronomia/stelle-sul-soffitto/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “le stelle sul soffitto”, passo 3 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “spegni la luce della stanza. tieni la torcia dietro al cartoncino.”

```text
Stanza buia: la bambina, di spalle, tiene una torcia dietro il cartoncino forato puntato verso il soffitto.
```

### `public/images/y1/astronomia/stelle-sul-soffitto/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “le stelle sul soffitto”, passo 4 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “premi il bottone della torcia. stellarium! le stelle sul soffitto!”

```text
Il soffitto della cameretta pieno di puntini luminosi a forma di carro; la bambina e il gufetto mascotte guardano in su a bocca aperta.
```

### `public/images/y1/astronomia/stelle-sul-soffitto/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “le stelle sul soffitto”, passo 5 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “questa è l'orsa maggiore. sembra un carro con il manico!”

```text
Le sette stelle dell'Orsa Maggiore brillano sul soffitto collegate da una sottile linea dorata a forma di carro.
```

### `public/images/y1/astronomia/facce-della-luna/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “le facce della luna”, passo 1 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “fai buio nella stanza. l'adulto tiene la torcia: è il sole.”

```text
Stanza buia: un adulto, visto di spalle, tiene ferma una torcia accesa su un mobile, come un piccolo sole.
```

### `public/images/y1/astronomia/facce-della-luna/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “le facce della luna”, passo 2 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “tieni la palla bianca con il braccio teso. è la luna.”

```text
La bambina, di profilo, tiene una palla bianca davanti a sé con il braccio teso.
```

### `public/images/y1/astronomia/facce-della-luna/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “le facce della luna”, passo 3 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “la tua testa è la terra. gira piano su te stessa.”

```text
La bambina, vista di lato, ruota piano su se stessa tenendo la palla davanti; il gufetto mascotte gira con lei.
```

### `public/images/y1/astronomia/facce-della-luna/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “le facce della luna”, passo 4 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “guarda la palla mentre giri. la parte luminosa cambia forma!”

```text
Primo piano della palla: una metà illuminata e una in ombra, come una mezza luna.
```

### `public/images/y1/astronomia/facce-della-luna/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “le facce della luna”, passo 5 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “stellarium! hai visto la luna piena, mezza e nuova.”

```text
Le fasi della luna disegnate in fila in oro su un cielo notturno; la bambina apprendista le indica felice.
```

### `public/images/y1/astronomia/diario-della-luna/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il diario della luna”, passo 1 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “stasera cerca la luna dalla finestra con l'adulto. disegnala.”

```text
La bambina, di spalle, guarda dalla finestra una falce di luna in cielo; accanto a lei un quaderno e una matita.
```

### `public/images/y1/astronomia/diario-della-luna/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il diario della luna”, passo 2 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “guarda di nuovo la luna. è più grande o più piccola?”

```text
Dalla finestra si vede una mezza luna; la mano della bambina disegna sul quaderno.
```

### `public/images/y1/astronomia/diario-della-luna/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il diario della luna”, passo 3 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “disegnala ancora. sta cambiando forma, piano piano.”

```text
Il quaderno con tre disegni della luna, ognuno più pieno del precedente; il gufetto mascotte li conta.
```

### `public/images/y1/astronomia/diario-della-luna/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il diario della luna”, passo 4 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “ancora un disegno. la luna è quasi tonda?”

```text
Una luna quasi piena brilla sopra i tetti; la bambina, di spalle, la indica.
```

### `public/images/y1/astronomia/diario-della-luna/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il diario della luna”, passo 5 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “stellarium! guarda tutti i disegni insieme. la luna è cambiata!”

```text
Il quaderno aperto con cinque lune disegnate in fila, da falce a piena, circondate da stelline dorate.
```

### `public/images/y1/astronomia/la-mia-costellazione/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la mia costellazione”, passo 1 di 5, da sola. Testo del passo: “prendi il foglio scuro. è il tuo cielo di notte.”

```text
Vista dall'alto: le mani di una bambina appoggiano un cartoncino blu notte su un tavolo di legno.
```

### `public/images/y1/astronomia/la-mia-costellazione/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la mia costellazione”, passo 2 di 5, da sola. Testo del passo: “attacca sette stelline adesive dove vuoi.”

```text
Le dita della bambina attaccano stelline argentate sparse sul cartoncino.
```

### `public/images/y1/astronomia/la-mia-costellazione/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la mia costellazione”, passo 3 di 5, da sola. Testo del passo: “unisci le stelle con il gessetto. che forma vedi?”

```text
La mano della bambina traccia con il gessetto linee bianche tra le stelline; prende forma un animale buffo.
```

### `public/images/y1/astronomia/la-mia-costellazione/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la mia costellazione”, passo 4 di 5, da sola. Testo del passo: “dai un nome alla tua costellazione. per esempio: il gatto volante.”

```text
La costellazione finita a forma di gatto con le ali; il gufetto mascotte la guarda con un cannocchiale.
```

### `public/images/y1/astronomia/la-mia-costellazione/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la mia costellazione”, passo 5 di 5, da sola. Testo del passo: “stellarium! racconta all'adulto la storia della tua costellazione.”

```text
La bambina apprendista, di lato, mostra il cartoncino a un adulto e racconta gesticolando; scintille dorate.
```

### `public/images/y1/creature-magiche/creatura-di-pigna/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la creatura di pigna”, passo 1 di 5, da sola. Testo del passo: “raccogli una pigna, foglie e rametti caduti a terra.”

```text
Le mani di una bambina raccolgono una pigna e qualche foglia da terra in un bosco d'autunno.
```

### `public/images/y1/creature-magiche/creatura-di-pigna/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la creatura di pigna”, passo 2 di 5, da sola. Testo del passo: “la pigna è il corpo. infila due foglie tra le scaglie: sono ali!”

```text
Le dita della bambina infilano due foglie tra le scaglie della pigna, come ali.
```

### `public/images/y1/creature-magiche/creatura-di-pigna/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la creatura di pigna”, passo 3 di 5, da sola. Testo del passo: “infila due rametti sotto la pigna. sono le zampe.”

```text
Le mani della bambina infilano due rametti nella base della pigna; ora sta in piedi.
```

### `public/images/y1/creature-magiche/creatura-di-pigna/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la creatura di pigna”, passo 4 di 5, da sola. Testo del passo: “con la plastilina fai il musetto e un piccolo becco.”

```text
Primo piano: le dita della bambina modellano un musetto di plastilina con un becco e lo attaccano in cima alla pigna.
```

### `public/images/y1/creature-magiche/creatura-di-pigna/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la creatura di pigna”, passo 5 di 5, da sola. Testo del passo: “di' la formula: zampettus! dai un nome alla tua creatura.”

```text
La creatura di pigna finita sul palmo della bambina apprendista; il gufetto mascotte le fa un inchino. Scintille dorate.
```

### `public/images/y1/creature-magiche/riccio-di-foglie/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il riccio di foglie”, passo 1 di 5, da sola. Testo del passo: “disegna un grande ovale sul foglio. è il corpo del riccio.”

```text
La mano di una bambina disegna a matita un grande ovale su un foglio bianco.
```

### `public/images/y1/creature-magiche/riccio-di-foglie/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il riccio di foglie”, passo 2 di 5, da sola. Testo del passo: “a un lato disegna il musetto a punta e il nasino.”

```text
La mano della bambina disegna un muso a punta con un nasino tondo da un lato dell'ovale.
```

### `public/images/y1/creature-magiche/riccio-di-foglie/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il riccio di foglie”, passo 3 di 5, da sola. Testo del passo: “passa la colla sulla schiena del riccio.”

```text
La mano della bambina passa la colla stick sulla parte alta dell'ovale.
```

### `public/images/y1/creature-magiche/riccio-di-foglie/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il riccio di foglie”, passo 4 di 5, da sola. Testo del passo: “attacca le foglie una sopra l'altra. sono gli aculei!”

```text
Le dita della bambina attaccano foglie secche sovrapposte come aculei; il gufetto mascotte le passa una foglia gialla.
```

### `public/images/y1/creature-magiche/riccio-di-foglie/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il riccio di foglie”, passo 5 di 5, da sola. Testo del passo: “di' la formula: zampettus! il riccio è pronto per il letargo.”

```text
Il collage del riccio di foglie finito; la bambina apprendista lo mostra fiera, scintille dorate.
```

### `public/images/y1/creature-magiche/caccia-alle-orme/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la caccia alle orme”, passo 1 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “una creatura ha lasciato orme in casa! l'adulto le ha viste.”

```text
Orme di carta a tre dita sparse sul pavimento di una casa; la bambina, di spalle, le scopre sorpresa.
```

### `public/images/y1/creature-magiche/caccia-alle-orme/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la caccia alle orme”, passo 2 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “trova la prima orma. guarda verso dove punta.”

```text
Primo piano di un'orma di carta sul pavimento; il dito della bambina indica la direzione delle dita.
```

### `public/images/y1/creature-magiche/caccia-alle-orme/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la caccia alle orme”, passo 3 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “segui le orme una dopo l'altra. contale ad alta voce!”

```text
La bambina, vista di lato, cammina in punta di piedi seguendo le orme; il gufetto mascotte conta sulle piume.
```

### `public/images/y1/creature-magiche/caccia-alle-orme/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la caccia alle orme”, passo 4 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “l'ultima orma porta a una sorpresa. che cos'è?”

```text
Dietro un cuscino del divano spunta una piccola sorpresa; la mano della bambina la scopre.
```

### `public/images/y1/creature-magiche/caccia-alle-orme/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la caccia alle orme”, passo 5 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “zampettus! disegna la creatura che ha lasciato le orme.”

```text
Un foglio con il disegno di una creatura magica con zampe a tre dita; la bambina apprendista colora, scintille dorate.
```

### `public/images/y1/creature-magiche/casetta-per-creature/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la casetta per creature”, passo 1 di 5, da sola. Testo del passo: “prendi una scatola da scarpe. sarà la casa della creatura.”

```text
Le mani di una bambina aprono una scatola da scarpe vuota sul pavimento.
```

### `public/images/y1/creature-magiche/casetta-per-creature/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la casetta per creature”, passo 2 di 5, da sola. Testo del passo: “disegna una porta e una finestra sulla scatola.”

```text
La mano della bambina disegna una porta tonda e una finestra con le tendine sul lato della scatola.
```

### `public/images/y1/creature-magiche/casetta-per-creature/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la casetta per creature”, passo 3 di 5, da sola. Testo del passo: “fai il letto con cotone e foglie secche.”

```text
Le mani della bambina sistemano cotone e foglie secche in un angolo della scatola come un lettino.
```

### `public/images/y1/creature-magiche/casetta-per-creature/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la casetta per creature”, passo 4 di 5, da sola. Testo del passo: “metti dentro la creatura di pigna. ora ha una casa!”

```text
La creatura di pigna appoggiata sul lettino nella scatola; il gufetto mascotte le rimbocca le coperte.
```

### `public/images/y1/creature-magiche/casetta-per-creature/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la casetta per creature”, passo 5 di 5, da sola. Testo del passo: “di' la formula: zampettus! racconta a piumino chi ci abita.”

```text
La bambina apprendista, di lato, racconta qualcosa al gufetto mascotte davanti alla casetta; scintille dorate.
```

### `public/images/y1/volo/aeroplanino-magico/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “l'aeroplanino magico”, passo 1 di 5, da sola. Testo del passo: “piega il foglio a metà per lungo. poi riaprilo.”

```text
Le mani di una bambina piegano un foglio a metà nel senso della lunghezza e lo riaprono.
```

### `public/images/y1/volo/aeroplanino-magico/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “l'aeroplanino magico”, passo 2 di 5, da sola. Testo del passo: “piega i due angoli di sopra fino alla riga in mezzo.”

```text
Le mani della bambina piegano gli angoli in alto del foglio fino alla piega centrale, formando una punta.
```

### `public/images/y1/volo/aeroplanino-magico/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “l'aeroplanino magico”, passo 3 di 5, da sola. Testo del passo: “piega ancora i lati fino alla riga. la punta diventa più stretta.”

```text
Le mani della bambina piegano di nuovo i bordi verso il centro; la punta si fa più affilata.
```

### `public/images/y1/volo/aeroplanino-magico/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “l'aeroplanino magico”, passo 4 di 5, da sola. Testo del passo: “chiudi l'aereo a metà. abbassa le ali, una per parte.”

```text
Le mani della bambina chiudono il foglio lungo la piega e abbassano le ali; il gufetto mascotte controlla che siano uguali.
```

### `public/images/y1/volo/aeroplanino-magico/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “l'aeroplanino magico”, passo 5 di 5, da sola. Testo del passo: “di' la formula: volavola! lancialo dritto, lontano dalle persone.”

```text
La bambina apprendista, di lato, lancia l'aeroplanino che vola dritto in una stanza luminosa; scintille dorate.
```

### `public/images/y1/volo/gara-di-volo/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la gara di volo”, passo 1 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “prepara due aeroplanini. uno per te e uno per l'adulto.”

```text
Due aeroplanini di carta di colori diversi appoggiati su un tavolo; le mani della bambina ne prendono uno.
```

### `public/images/y1/volo/gara-di-volo/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la gara di volo”, passo 2 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “segna la partenza con il nastro sul pavimento.”

```text
Le mani della bambina attaccano una striscia di nastro colorato sul pavimento di un corridoio.
```

### `public/images/y1/volo/gara-di-volo/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la gara di volo”, passo 3 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “volavola! lanciate insieme al tre: uno, due, tre!”

```text
La bambina e un adulto, visti di spalle, lanciano insieme i due aeroplanini dalla linea di partenza.
```

### `public/images/y1/volo/gara-di-volo/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la gara di volo”, passo 4 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “conta i passi fino a ogni aereo.”

```text
La bambina, di lato, cammina a passi grandi verso un aeroplanino atterrato; il gufetto mascotte conta con le piume.
```

### `public/images/y1/volo/gara-di-volo/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la gara di volo”, passo 5 di 5, con un adulto: si vedono anche le mani dell’adulto. Testo del passo: “chi ha vinto? piega un po' le ali e riprova!”

```text
Le mani della bambina piegano leggermente in su il bordo delle ali dell'aeroplanino per un nuovo lancio.
```

### `public/images/y1/volo/scopa-di-carta/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la scopa di carta”, passo 1 di 5, da sola. Testo del passo: “arrotola un foglio stretto stretto. è il manico della scopa.”

```text
Le mani di una bambina arrotolano un foglio di carta molto stretto, come un bastone.
```

### `public/images/y1/volo/scopa-di-carta/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la scopa di carta”, passo 2 di 5, da sola. Testo del passo: “ferma il manico con un pezzo di nastro adesivo.”

```text
Le mani della bambina chiudono il rotolo con un pezzo di nastro adesivo.
```

### `public/images/y1/volo/scopa-di-carta/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la scopa di carta”, passo 3 di 5, da sola. Testo del passo: “strappa un altro foglio a strisce lunghe, con le mani.”

```text
Le mani della bambina strappano un foglio in strisce lunghe; alcune strisce cadono sul tavolo.
```

### `public/images/y1/volo/scopa-di-carta/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la scopa di carta”, passo 4 di 5, da sola. Testo del passo: “avvolgi le strisce in fondo al manico. fermale con il nastro.”

```text
Le mani della bambina avvolgono le strisce intorno a un'estremità del manico e le fermano con il nastro.
```

### `public/images/y1/volo/scopa-di-carta/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “la scopa di carta”, passo 5 di 5, da sola. Testo del passo: “di' la formula: volavola! cavalca la scopa e fai un giro.”

```text
La bambina apprendista, di lato, cammina a cavallo della scopa di carta con i capelli al vento; il gufetto mascotte vola accanto.
```

### `public/images/y1/volo/cerchio-volante/step-01.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il cerchio volante”, passo 1 di 5, da sola. Testo del passo: “piega il foglio e strappa due strisce: una lunga e una corta.”

```text
Le mani di una bambina strappano due strisce da un foglio piegato, una lunga e una corta.
```

### `public/images/y1/volo/cerchio-volante/step-02.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il cerchio volante”, passo 2 di 5, da sola. Testo del passo: “fai un cerchio grande con la striscia lunga. chiudilo con il nastro.”

```text
Le mani della bambina chiudono la striscia lunga ad anello e la fermano con il nastro adesivo.
```

### `public/images/y1/volo/cerchio-volante/step-03.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il cerchio volante”, passo 3 di 5, da sola. Testo del passo: “fai un cerchio piccolo con la striscia corta.”

```text
Le mani della bambina chiudono la striscia corta in un anellino.
```

### `public/images/y1/volo/cerchio-volante/step-04.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il cerchio volante”, passo 4 di 5, da sola. Testo del passo: “attacca i cerchi alla cannuccia: il grande dietro, il piccolo davanti.”

```text
Le mani della bambina fissano con il nastro l'anello grande a un'estremità della cannuccia e quello piccolo all'altra.
```

### `public/images/y1/volo/cerchio-volante/step-05.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 1200×900 (4:3)
- **Contesto:** “il cerchio volante”, passo 5 di 5, da sola. Testo del passo: “di' la formula: volavola! lancialo piano, con il cerchio piccolo avanti.”

```text
La bambina apprendista, di lato, lancia piano il cerchio volante che plana lontano; scintille dorate, il gufetto mascotte lo insegue.
```

## Adesivi (28)

### `public/images/stickers/calderone-schiumoso.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “calderone schiumoso”, vinto finendo “il vulcano nel calderone”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: un piccolo calderone nero con schiuma viola che trabocca e tre bollicine dorate, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/pozione-arcobaleno.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “pozione arcobaleno”, vinto finendo “la pozione cambia colore”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: tre piccole fiale rosa, viola e verde che si toccano, con una stellina dorata, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/latte-danzante.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “latte danzante”, vinto finendo “il latte magico”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: un piattino bianco con una spirale di colori rosso, blu e giallo, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/fango-ubbidiente.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “fango ubbidiente”, vinto finendo “il fango che obbedisce”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: una ciotolina con fango verde lucido e un ditino che ci rimbalza sopra, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/carta-spia.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “carta spia”, vinto finendo “trovo la tua carta”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: una carta da gioco con una piccola lente d'ingrandimento dorata sopra, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/moneta-svanita.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “moneta svanita”, vinto finendo “la moneta che sparisce”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: una moneta dorata che si dissolve in stelline, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/carta-capovolta.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “carta capovolta”, vinto finendo “la carta capovolta”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: una carta da gioco che fa una capriola con una scia di stelline, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/rosse-e-nere.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “rosse e nere”, vinto finendo “rosse e nere obbedienti”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: due carte incrociate, una con un cuore rosso e una con una picca nera, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/musetto-di-gatto.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “musetto di gatto”, vinto finendo “diventa un gatto”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: il musetto di un gattino con naso rosa e baffi, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/piuma-di-gufo.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “piuma di gufo”, vinto finendo “diventa un gufo”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: il gufetto mascotte tondo con il cappellino a punta e una piuma dorata, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/cappello-di-carta.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “cappello di carta”, vinto finendo “il cappello da maga”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: un cappello di carta piegato con stelline disegnate, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/ventaglio-di-stelle.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “ventaglio di stelle”, vinto finendo “il ventaglio magico”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: un ventaglio di carta aperto con stelline dorate, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/germoglio.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “germoglio magico”, vinto finendo “il fagiolo magico”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: un fagiolo da cui spunta un germoglio verde con due foglie a cuore, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/testa-d-erba.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “testa d'erba”, vinto finendo “la testa d'erba”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: un vasetto con faccina sorridente e capelli d'erba verdi spettinati, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/sedano-arcobaleno.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “sedano arcobaleno”, vinto finendo “il sedano arcobaleno”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: un gambo di sedano con foglie rosse e blu, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/foglia-d-oro.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “foglia d'oro”, vinto finendo “l'erbario magico”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: una foglia di quercia dorata pressata, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/grande-carro.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “grande carro”, vinto finendo “le stelle sul soffitto”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: le sette stelle dorate del Grande Carro su un cielo blu notte, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/falce-di-luna.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “falce di luna”, vinto finendo “le facce della luna”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: una falce di luna dorata sorridente con una stellina, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/luna-piena.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “luna piena”, vinto finendo “il diario della luna”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: una luna piena dorata con i crateri morbidi e il gufetto mascotte seduto sopra, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/stella-di-cora.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “la mia stella”, vinto finendo “la mia costellazione”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: una stella dorata a cinque punte con una scia, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/creatura-di-pigna.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “creatura di pigna”, vinto finendo “la creatura di pigna”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: una buffa creatura di pigna con ali di foglia rossa, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/riccio-d-autunno.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “riccio d'autunno”, vinto finendo “il riccio di foglie”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: un riccio con aculei di foglie rosse e gialle, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/orma-magica.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “orma magica”, vinto finendo “la caccia alle orme”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: un'orma dorata a tre dita con stelline, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/casetta-magica.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “casetta magica”, vinto finendo “la casetta per creature”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: una casetta di cartone con una porta tonda e una finestrella illuminata, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/aeroplanino.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “aeroplanino”, vinto finendo “l'aeroplanino magico”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: un aeroplanino di carta con una scia di stelline dorate, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/coppa-del-volo.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “coppa del volo”, vinto finendo “la gara di volo”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: una coppetta dorata con due ali di carta, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/scopa-volante.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “scopa volante”, vinto finendo “la scopa di carta”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: una scopa di carta con una scia di stelline, contorno bianco spesso da adesivo, sfondo trasparente.
```

### `public/images/stickers/cerchio-volante.webp`

- **Stato:** ✅ presente
- **Dimensioni:** 512×512 (1:1), sfondo trasparente
- **Contesto:** Adesivo “cerchio volante”, vinto finendo “il cerchio volante”. Sfondo trasparente, bordo bianco da adesivo.

```text
Adesivo rotondo: una cannuccia con due anelli di carta colorati in volo, contorno bianco spesso da adesivo, sfondo trasparente.
```

## Icona dell’app (1)

### `assets/icon-master.png`

- **Stato:** ✅ presente
- **Dimensioni:** 1024×1024 (1:1)
- **Contesto:** Master delle icone PWA (va in assets/, non in public/). Le icone vengono generate in build. Ora c’è un segnaposto.

```text
Icona di app: il gufetto Piumino con il cappellino a punta blu e la stellina d’oro, a mezzo busto, impresso in oro su tela rosso scuro (#4a1414). Forme semplici e grandi, leggibili a 48 pixel. Soggetto dentro il cerchio centrale (80% del lato), nessuna scritta.
```
