# Pub Beautiful · Aosta

Sito statico senza compilazione né dipendenze esterne. Apri index.html o esegui `python3 -m http.server 8000` dalla cartella del progetto. Per il deploy pubblica il contenuto della cartella principale su un hosting statico. Per GitHub Pages seleziona il ramo main e la cartella / (root).

## Aggiornamenti

- In **data.js**, modifica le dieci voci di `taps` mantenendo i numeri da #01 a #10. Il filtro usa `cat` (chiara, ambrata, scura, luppolata, acida). Inserisci ABV con %, IBU e SRM numerici e il colore esadecimale in `color`. Imposta `status` a "new", "low" o "" per segnalare una nuova spina, una in esaurimento o disponibilità ordinaria. La taplist è manuale. Ripubblica le modifiche a ogni cambio fusto.
- `food` è la posizione del panino in `sandwiches`, contando da zero. Ogni riga dei panini contiene nome, prezzo, ingredienti, etichetta e numero della spina consigliata senza #, per esempio "04". Usa solo contenuti editoriali fidati.
- Sostituisci in **assets/** i file WebP mantenendo i nomi. Usa hero.webp orizzontale 16:9 con bicchiere a destra, menu-0.webp fino a menu-5.webp e pub-0.webp fino a pub-2.webp quadrati con soggetto centrale. Aggiorna le descrizioni della galleria in app.js.
- Per il video copia un MP4 H.264 in assets e imposta `const video = "assets/hero.mp4";` in data.js. La foto resta disponibile in caso di errore, autoplay bloccato o preferenza per movimento ridotto.
- Imposta `phone` in data.js con il numero internazionale effettivo per mostrare “Chiama” in navigazione e nel footer. In index.html puoi cambiare gli orari e i due link di Google Maps, ora basati sulla ricerca per nome e città.

## Prima della pubblicazione

Le foto sono generate e il logo è illustrativo. Verifica con il locale orari, posizione, disponibilità e dati delle birre, valori SRM stimati, prezzi, ingredienti e indicazioni alimentari, in particolare “Senza lattosio”. Gli ultimi tre panini sono proposte da confermare.

Font Oswald e Inter distribuiti localmente sotto licenza SIL OFL, inclusa nella cartella assets.
