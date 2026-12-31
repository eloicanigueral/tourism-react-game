TO-DO
prov

per exxecutar.. descarregar el projecte
*cal tenir node.js instalat
i a la carpeta /tourism executar **npm run dev**
llavors aixo mostarà una ip local (probablement localhost:5173), obrirho en el navegador i disfrutar


Esquema per al README

Pregunta que ho decideix: què necessito?

useState

Què és: una dada que es veu a la pantalla.
Quan: si canvia, la pantalla s'ha de repintar.
Al projecte: player, photos, flash, muted.
Regla: mai es canvia directament; es fa amb setX(...).

useRef

Què és: una caixa (.current) que sobreviu als renders. Canviar-la no repinta.
Quan: per donar ordres a un element real (audio, video, input) o guardar un valor que no es veu.
Al projecte: audioRef (.play(), .muted).

useEffect

Què és: codi que s'executa després de pintar, per connectar-se amb el que està fora de React.
Quan: listeners a window, timers, sincronitzar amb un <audio>.
Al projecte: teclat per moure's, tecla E, sincronitzar muted amb l'àudio.
Array []: quan s'ha de tornar a executar ([] = un sol cop). Cal el return de neteja si has creat un listener.

Props (extra): com passa dades un component pare als fills (onSelfie, photos, muted).

Si t'hi ha ficar exemples teus, hi aniran bé: "si canvia i ho veig → state; si he de manar a un element → ref; si em connecto al món de fora → effect".