import {useState, useEffect} from "react";

// hardcoded map... 0  for green, 1 for monument, 2 for water, 3 for road
const MAP = [
    [0,0,1,0],
    [0,2,0,0],
    [0,0,0,3],
]

function Game(){
    const [player, setPlayer] = useState({row:0, col:0}); /*no acabo d entendre el [player, setplayer]*/

    useEffect(()=>{
        const move = (e) => { /*e de event...*/
            const k = e.key.toLowerCase(); /**per saber quina tecla s'ha apretat.. la passem a minuscules */
            setPlayer(p=>{ /*d on obte la p aquesat...?? qui li passa??*/
                let {row,col} = p; /*row i col a on esta el ninot*/
                if(k==='w' || k==="arrowup") row--;
                if(k==='s' || k==="arrowdown") row++;
                if(k==='a' || k==="arrowleft") col--;
                if(k==='d' || k==="arrowright") col++;
                
                if(MAP[row]?.[col] === undefined) return p; /*si estem fora el mapa.. no ens movem... no entenc el pq de ?*/
                return {row,col};
            });
        };
        window.addEventListener("keydown", move); /*escoltem per a rebre una altre tecla apretada*/
        return () => window.removeEventListener("keydown", move); //un cop "escoltada" una telca treiem el listener per no saturar... o algo  yoquese seguretat
    }, []); /*no entenc el pq de []*/

    return (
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
      );
}

export default Game