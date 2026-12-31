import {useState, useEffect} from "react";


//pel mapa primer he creat una graella 16x10 amb tot de herba.. (0)... llavors he posat la muralla al voltant, el riu i els espais emblematics
//finalment, un cop tot funcionava, al gimp he recreat el mapa amb pixels i he col·locat imatges reals de diversos punts
// 0 free | 1 mur | 2 riu | 10 catedral | 11 pont Eiffel | 12 lleona | 13 la devesa | 14 cases del riu
const MAP = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,14,2,2,2,14,0,0,0,0,0,0,1],
    [1,0,0,0,0,14,2,2,2,14,0,0,12,0,0,1],
    [1,0,0,0,0,0,14,2,2,2,14,0,12,12,0,1],
    [1,0,0,0,0,0,0,11,11,11,0,0,0,0,0,1],
    [1,13,13,13,13,0,0,2,2,2,0,0,0,0,0,1],
    [1,13,13,13,13,0,2,2,2,0,0,0,10,10,0,1],
    [1,13,13,13,13,0,0,2,2,2,0,0,10,10,0,1],
    [1,13,13,13,13,0,0,0,2,2,2,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  ];
  const BLOCK = [1, 2]; //forbidden to pass trough or stay on a wall or in the water
  
  const PLACES = {
    10: { name: "Catedral", img: "/img/selfiecatedral.jpg", video: "/video/catedral.mp4", text: "The iconic cathedral of the city.", activity: "Climb 100 stairs!" },
    11: { name: "Pont Eiffel", img: "/img/selfieeiffel.jpg", video: "/video/pont.mp4", text: "Designed by the same as the Eiffel Tower", activity: "Cross the red bridge!"},
    12: { name: "Cul de la Lleona", img: "/img/selfielleona.jpg", video: "/video/lleona.mp4", text: "The emblematic sculture of the city.", activity: "Kiss her ass!" },
    13: { name: "Parc de la Devesa", img: "/img/selfiedevesa.jpg", video: "/video/devesa.mp4", text: "The big park of the city full of 'plataners'.", activity: "Stroll through the gardens!" },
    14: { name: "River Houses", img: "/img/selfiecases.jpg", video: "/video/cases.mp4", text: "The iconic houses touching the river.", activity: "Take a selfie with the colorfull houses!" },
  };



function Game({onSelfie}){

    const [player, setPlayer] = useState({row:1, col:1});  /*declare and initializate player*/
    //segur d aixo d abaix?.. no es pot posar temporitzador al css ooo desde el js? -----------------------------------------------------
    const [flash, setFlash] = useState(false); //for the "flash" we need another state, without it we could activate it but not disable
    const place = PLACES[MAP[player.row][player.col]]; //find if we have a monument on the same coordenates

    //he d acabar de veure com funciona el useeffect... ------------------------------------------------------------------------------------
    useEffect(()=>{
        const move = (e) => { /*e of event...*/
            const k = e.key.toLowerCase(); /**to know which key has been pressed -> we transform it to lower*/
            setPlayer(p=>{ /*to run a function.... p is the player*/
                let {row,col} = p; /*row & col where the player is*/
                if(k==='w' || k==="arrowup") row--;
                if(k==='s' || k==="arrowdown") row++;
                if(k==='a' || k==="arrowleft") col--;
                if(k==='d' || k==="arrowright") col++;
                
                const fila = MAP[row];
                if(fila === undefined) return p; /*if we pretend to go outside the map, we don't move and return the actual position*/
                
                const casella = fila[col];
                if(casella === undefined || BLOCK.includes(casella)) return p; //"includes" is like a .find()
                                                    
                return {row,col};
            });
        };

        window.addEventListener("keydown", move); /*for each key pressed, we execute "move"*/
        
        return () => window.removeEventListener("keydown", move); //when the game finishes, we remove the listener
    }, []); /*[] to execute only once (on the first render)*/
    //inside [] we should/have to put when we want the effect to execute again. if we put [player], every time it changes, the effect would execute


    const goTo = (r, c) => { //if the user cliks one cell, we check if we can go there:
        if (BLOCK.includes(MAP[r][c])) return; // if it is in "BLOCK", we don't move
        setPlayer({ row: r, col: c });
    };


    const takeSelfie = () => { 
        //if(!place) return; //only has to work if we are on a monument
        onSelfie(place); //indicate the place we want the selfie at
        setFlash(true);  //activate the flash (all the screen white)
        setTimeout(()=>setFlash(false),300); //after 300ms we desactivate the flash
    };

    useEffect(() => { //for also taking a selfie with E key, same structure as to move with the keyboard
        const selfie = (e) => {
            if (place && e.key.toLowerCase()==="e") takeSelfie();
        };
        window.addEventListener("keydown", selfie);
        return () => window.removeEventListener("keydown", selfie);
    }, [place, onSelfie]); //in this case, we want to know exactly where the player is, so we execute again this effect to get the actual place
    //every time the "game" executes, we are on a new place, so we want to be updated


    return (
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


    <div className="game">
        <div className="map">
            {/** emmmmmmmmmmmmmmmmmmmmmm en vd cal aquest for aqui o era nomes pel css oo klk????......................................---------------- */}
            {MAP.map((row, r)=> //is like a for.. this would be the "i"
                row.map((type, c)=>( //and this the "j"
                    <div key={`${r}-${c}`} className={`casella t${type}`} onClick={()=>goTo(r,c)}>  {/**vale si potser si q cal calr pel "togo" peroo la key no.. o el class no */}
                        {/* //pel css.. posem que es class casella, i assobre de tipus X (del color.. =tX)
                        // el key es per saber quin elment estem tractant, per identificar lelement d la llista */}
                        {player.row === r && player.col === c && (
                            <img src="/img/ninot.png" className="player" alt="🧍" />
                        )} {/*per inicialitzarf el ninot...*/}
                    </div>
                ))
            )}
        </div>

        <aside className="info">
        {place ? (  <>    {/** aixi nomes s'ensenya quan estem en un place */}
                    <b><u>{place.name}</u></b>
                    <p> {place.text} </p>
                    <video  src={place.video} autoplay muted loop controls/> {/**nose si he de posar key={place.video}, i el control ĺhauria d treure.. preoo esq no fa autoplay... */}
                    <button onClick={takeSelfie}>Take a selfie in <u>{place.name}</u>   (<b><i>E</i></b>)</button>
                </>) : (<> {/**si no hi som.. mostrem el seguent: */}
                        <u>Move to discover Girona</u>
                        {/**intentar fer algun breack aqui per posar distancia o algo no??.. */}
                        <ul>
                            <p>To move you can:</p>
                            <li>Use the keyboard (ASWD or arrows)</li>
                            <li>Click on the destination</li>
                        </ul>
                        <br></br>
                        <p>When you arrive on a touristic place, here you will see a button to take a selfie</p>
                        <p>You can take the selfie throught the keyboard with the letter "<b>E</b>", or by touching the button</p>

                        <br></br>
                        <p>You cannot move or stay on the river or the (muralla) neither</p>
                        
                </>)}
        </aside>

        {flash && <div className="flash" />} {/**quan flash sigui true.. posem un div que ocupi tota la pantalla i sigui blanc (css) */}
    </div>
      );
}

export default Game