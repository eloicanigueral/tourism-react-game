import {useState, useEffect} from "react";

// hardcoded map... // 0 herba, 2 aigua, 3 camí, 10 catedral, 11 pont
const MAP = [
    [0, 10, 10, 0],
    [0, 10, 10, 2],
    [0, 3,  11, 11],
  ];
  
  const PLACES = {
    10: { name: "Catedral", img: "./img/catedral.png" },
    11: { name: "Pont Eiffel", img: "/img/pont.jpg" },
  };

function Game({onSelfie}){
    const [player, setPlayer] = useState({row:0, col:0});  /*delcarem el player.. ii inicialitzem*/
    /*retorna parella player... iii despres cridem setplayer per colocarlo*/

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
                if(casella === undefined || casella=== 2) return p; /*si estem fora el mapa o a l'aigua (2).. no ens movem... no entenc el pq de ?*/
                
                return {row,col};
            });
        };
        window.addEventListener("keydown", move); /*escoltem per a rebre una altre tecla apretada*/
        return () => window.removeEventListener("keydown", move); //quan s'acabi el "game" treure el listener (per evitar duplicats en proximes execucions..)
    }, []); /*[] pq s'executi un sol cop, sino s'aniria executant a cada "render" */
    //a [] hi hem d posar el q"quan volem que es torni a executar l'effect", com q no volem mai pues res.. si posesim [player], cada vegada que aqeust canvies, sexecutaria

    return (<>
        <div className="grid">
            {MAP.map((row, r)=>
                row.map((type, c)=>( //com un for.. per saber fila/columna
                    <div key={`${r}-${c}`} className={`casella t${type}`}> 
                        {/* //pel css.. posem que es class casella, i assobre de tipus X (del color.. =tX)
                        // el key es per saber quin elment estem tractant, per identificar lelement d la llista */}
                        {player.row === r && player.col === c && "🧍"} {/*per inicialitzarf el ninot...*/}
                    </div>
                ))
            )}
        </div>
        {place && ( //no acabo d entenre en vd pq es aixi amb { && }...
            <button onClick={()=>onSelfie(place)}>Make a selfie in {place.name}</button>
        )}
        </>
      );
}

export default Game