import {useState, useEffect} from "react";


//pel mapa primer he creat una graella XxX (nose les mides) amb tot de herba.. (0)... llavors he posat la muralla al voltant, el riu i les coses emblemantiques
//iii un cop fet.. al gimp (crec qm illor a photopea... l'he recreat amb pixels i les mides corresponents
// 0 free | 1 mur | 2 water/river | 10 cathedral | 11 pont Eiffel | 12 lleona ... | 13 la devesa
const MAP = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,2,2,2,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,2,2,2,0,0,0,12,0,0,1],
    [1,0,0,0,0,0,0,2,2,2,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,11,11,11,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,2,2,2,0,0,0,0,0,1],
    [1,0,0,13,0,0,2,2,2,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,2,2,2,0,0,0,10,0,1],
    [1,0,0,0,0,0,0,0,2,2,2,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  ];
  const BLOCK = [1, 2]; //forbidden to pass trough or stay on a wall or in the water

  /* another option of map: 
  
  
// 0 herba | 1 muralla | 2 aigua | 4 cases | 10 catedral | 11 pont | 12 lleona
const MAP = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,0,0,4,0,0,0,4,2,2,4,0,0,0,0,1],
  [1,0,0,10,0,0,0,4,2,2,4,0,4,0,0,1],
  [1,0,4,0,0,0,0,0,4,2,2,4,0,0,4,1],
  [1,0,0,0,0,0,12,0,4,2,2,4,0,4,0,1],
  [1,0,0,0,0,0,0,0,0,11,11,0,0,0,0,1],
  [1,0,4,0,0,0,0,0,4,2,2,4,0,0,4,1],
  [1,0,0,4,0,0,0,0,0,4,2,2,4,0,0,1],
  [1,0,0,0,0,4,0,0,0,4,2,2,4,0,4,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
];
const BLOCK = [1, 2, 4];   // afegeix el 4: no pots entrar a les cases


  */
  
  const PLACES = {
    10: { name: "Catedral", img: "/img/catedral.jpg", video: "/video/catedral.mp4", text: "The iconic cathedral of the city.", activity: "Climb 100 stairs!" },
    11: { name: "Pont Eiffel", img: "/img/pont.jpg", video: "/video/pont.mp4", text: "Designed by the same as the Eiffel Tower", activity: "Cross the red bridge!"},
    12: { name: "Cul de la Lleona", img: "/img/lleona.jpg", video: "/video/lleona.mp4", text: "The emblematic sculture of the city.", activity: "Kiss her ass!" },
    13: { name: "Parc de la Devesa", img: "/img/devesa.jpg", video: "/video/devesa.mp4", text: "The big park of the city.", activity: "Stroll through the gardens!" },
  };

function Game({onSelfie}){
    const [player, setPlayer] = useState({row:1, col:1});  /*delcarem el player.. ii inicialitzem*/
    /*retorna parella player... iii despres cridem setplayer per colocarlo*/
    const [flash, setFlash] = useState(false); //pel "flash" necessitem un altre state.. pq sino el podriem activar i no desactivar...
    const place = PLACES[MAP[player.row][player.col]]; //find if we have a monument on the same coordenates

    /*flux per entendre:
    move s'executa → calcula row/col nous → setPlayer({row,col}).
    setPlayer no pinta res: només guarda el valor nou i avisa React.
    React torna a executar Game() de dalt a baix. Ara useState retorna el player nou.
    El return es torna a executar amb el player nou.

    Cronologia:

Game() s'executa → useState crea el calaix amb {0,0} → player = {0,0} → pinta 🧍 a (0,0).
Prems W → move → setPlayer(p => ...) → React agafa el calaix ({0,0}) i el passa com a p.
La funció retorna {row:-1,col:0} → fora del mapa → return p → res canvia.
Prems S → p = {0,0} → retorna {1,0} → React guarda {1,0} al calaix i torna a executar Game().
useState ara retorna {1,0} → player = {1,0} → 🧍 es pinta una fila més avall.

*/
    useEffect(()=>{
        const move = (e) => { /*e de event...*/
            const k = e.key.toLowerCase(); /**per saber quina tecla s'ha apretat.. la passem a minuscules */
            setPlayer(p=>{ /*d on obte la p aquesat...?? qui li passa??*/
                let {row,col} = p; /*row i col a on esta el ninot*/
                if(k==='w' || k==="arrowup") row--;
                if(k==='s' || k==="arrowdown") row++;
                if(k==='a' || k==="arrowleft") col--;
                if(k==='d' || k==="arrowright") col++;
                
                const fila = MAP[row];
                if(fila === undefined) return p; /*si estem fora el mapa o a l'aigua (2).. no ens movem... no entenc el pq de ?*/
                
                const casella = fila[col];
                if(casella === undefined || BLOCK.includes(casella)) return p; /*si estem fora el mapa o a l'aigua (2).. no ens movem... no entenc el pq de ?*/
                                                    //includes es com un .find() dels map
                return {row,col};
            });
        };
        window.addEventListener("keydown", move); /*eexecutem move cada tecla apretada*/
        return () => window.removeEventListener("keydown", move); //quan s'acabi el "game" treure el listener (per evitar duplicats en proximes execucions..)
    }, []); /*[] pq s'executi un sol cop, sino s'aniria executant a cada "render" */
    //a [] hi hem d posar el q"quan volem que es torni a executar l'effect", com q no volem mai pues res.. si posesim [player], cada vegada que aqeust canvies, sexecutaria


    const goTo = (r, c) => {
        if (BLOCK.includes(MAP[r][c])) return; // si esta blocked...: no hi nem
        setPlayer({ row: r, col: c });
    };




    const takeSelfie = () => {
        if (!place) return; //dk why
        onSelfie(place);
        setFlash(true)
        setTimeout(()=>setFlash(false),300);
    };

    useEffect(() => { //per fer el selfie amb la lletra E .. mateixa estructura que per moure's amb el teclat...
        const onKey = (e) => { //onKey es com el nom de la funcio del effect q fa al apretar e.. alugal canviar el nom pero nose 
            if (e.key.toLowerCase()==="e") takeSelfie();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [place, onSelfie]); //aqui si q volem que canvii segons a on estigui el jugador...i ens agafi el place actual
    //cada vegada que game s'exectua.. es un place nou.. i per tant volem que aixo canvii tambe per posar el selfie a on toca..


    return (
    //     <div className="top">
    //   <div
    //     className="mapa"
    //     style={{ backgroundImage: "url(/img/mapa.png)" }}
    //   >
    //     {MAP.map((fila, r) =>
    //       fila.map((tipus, c) => (
    //         <div key={`${r}-${c}`} className={`casella t${tipus}`} />
    //       ))
    //     )}
    //     <div
    //       className="player"
    //       style={{ left: player.col * CASELLA, top: player.row * CASELLA }}
    //     >
    //       🧍
    //     </div>
    //     {flash && <div className="flash" />}
    //   </div>

    //   <aside className="info">
    //     {place ? (
    //       <>
    //         <h2>{place.name}</h2>
    //         <p>{place.text}</p>
    //         <p><strong>Activitat:</strong> {place.activity}</p>
    //         <button onClick={takeSelfie}>📸 Selfie (E)</button>
    //       </>
    //     ) : (
    //       <p>Mou-te amb WASD o les fletxes per descobrir Girona.</p>
    //     )}
    //   </aside>
    // </div>


    <div className="top">
        <div className="grid">
            {MAP.map((row, r)=>
                row.map((type, c)=>( //com un for.. per saber fila/columna
                    <div key={`${r}-${c}`} className={`casella t${type}`} onClick={()=>goTo(r,c)}> 
                        {/* //pel css.. posem que es class casella, i assobre de tipus X (del color.. =tX)
                        // el key es per saber quin elment estem tractant, per identificar lelement d la llista */}
                        {player.row === r && player.col === c && "🧍"} {/*per inicialitzarf el ninot...*/}
                    </div>
                ))
            )}
        </div>

        <aside className="info">
        <p>{place ? place.name : "Move to discover Girona"}</p>
        {place && (  <> {/** aixi nomes s'ensenya quan estem en un place */}
            <button onClick={takeSelfie}>Take a selfie in {place.name}</button>
            <video  src={place.video} autoplay muted loop controls/> {/**nose si he de posar key={place.video} */}
        </>)}
        </aside>

        {flash && <div className="flash" />} {/**quan flash sigui true.. posem un div que ocupi tota la pantalla i sigui blanc (css) */}
    </div>
      );
}

export default Game