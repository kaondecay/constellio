# Elimină linia meridianului dintre polii cerului

## Obiectiv
Scoate din glob linia de referință care unește polul nord ceresc de polul sud ceresc, împreună cu punctele colorate de la cei doi poli, așa cum a cerut utilizatorul.

## Ce se modifică
- `src/components/constellio/Globe.tsx`

## Cum
Se șterge blocul de cod (marcat cu comentariul „Celestial-pole meridian”) care creează geometria `LineSegments` pentru cercul mare prin poli și cele două `Mesh` pentru marcatorii nord/sud. Nu se ating alte elemente: stelele, contururile constelațiilor, liniile asterismului, inelul atmosferic sau logica de rotație.

## Rezultat așteptat
Globul rămâne cu stele, constelații evidențiate și interactivitatea existentă, dar fără axa vizuală de orientare nord-sud.
