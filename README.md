# bite

App mobile (HTML/CSS/JS senza dipendenze) per dieta, dispensa, diario e spesa. I dati restano nel browser (`localStorage`, chiave `spesa-dieta-v1`).

## Struttura

```
src/
  index.html        scheletro della pagina (segnaposto CSS / JS / versione)
  version.txt       numero di versione mostrato accanto al titolo
  css/              stili, nell'ordine di cascata (00-base … 90-icone-dispense)
  js/               codice diviso per area, concatenato in ordine di nome
    00-config  10-util  20-ui  30-model  40-alternatives  50-quiz
    60-diary   70-plan  75-import  80-pantry  85-scanner  90-home
    95-actions 97-boot (caricamento dati)  99-events (gestori di eventi, avvio)
  data/             dati fissi in JSON: config (pasti, giorni, colori),
                    foods (verdure, singolare→plurale), quiz (categorie), icons
build.py            genera index.html (online) e build/spesa-dieta.html (offline)
index.html          file pubblicato da GitHub Pages (GENERATO: non modificarlo a mano)
```

## Lavorare

1. Modifica i file in `src/`.
2. `python3 build.py` rigenera `index.html` (e `build/spesa-dieta.html`).
3. Per cambiare versione: modifica `src/version.txt`.

Nei file JS i blocchi `//#if online … //#endif` e `//#if offline … //#endif` (e `<!--#if online-->…<!--#endif-->` nell'HTML) distinguono la versione pubblicata (con ricerca prodotti Open Food Facts) da quella per l'anteprima.
Importante: l'ordine dei listener in `99-events.js` conta, non riordinarli.
