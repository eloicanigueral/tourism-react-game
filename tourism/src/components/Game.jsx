import {useState, useEffect} from "react";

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



function Game({onSelfie, muted}){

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
                
                const cell = fila[col];
                if(cell === undefined || BLOCK.includes(cell)) return p; //"includes" is like a .find()
                                                    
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
        if (!muted) new Audio("/audio/click2.mp3").play();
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
        <div className="game">
            <div className="map"> {/*to draw the board, one div per cell of MAP (r=row, c=colunn)*/}
                {MAP.map((row, r)=> //it would be like a for (r would be i).. row is the array for the row, and r would be the number of row
                    row.map((type, c)=>( //here c would be j; the first value would be the value of the cell (the type), and c the number of column
                        <div key={`${r}-${c}`} className={`cell t${type}`} onClick={()=>goTo(r,c)}> 
                            {/* before using the map as a picture, i used to paint every div depending on its class (type), 
                            now i use an image as a map, but in the App.css i still mantain the colors to the cells (comented)
                            key is for telling React the unique "ID" for each child of the map == cell */}
                            {player.row === r && player.col === c && (
                                <img src="/img/player.png" className="player" alt="🧍" />
                            )} {/*to "draw" the player*/}
                        </div>
                    ))
                )}
            </div>

            <aside className="info">
            {place ? (<div className="place"> {/**if we are on a place, show a video and be able to take a selfie*/}
                        <video src={place.video} autoPlay muted loop />
                        <div>
                            <b><u>{place.name}</u></b>
                            <p>{place.text}</p>
                            <button className="selfie" onClick={takeSelfie}>Take a selfie (<b>E</b>)</button>
                        </div>
                    </div>) : (<> {/**if we aren't in any place, we show the instructions: */}
                        <br></br><u><b>Move to discover Girona</b></u>
                        <br></br><br></br>
                        <p>To move you can:</p>
                        <ul>
                            <li>Use the keyboard (WASD or arrows)</li>
                            <li>Click on the destination</li>
                        </ul>
                        <br></br>
                        <p>When you arrive at a tourist spot, a button to take a selfie will appear here.</p>
                        <p>You can take it with the "<b>E</b>" key or by clicking the button.</p>
                        <br />
                        <p>You can't cross the river or the city walls.</p>
                            
                    </>)}
            </aside>

            {flash && <div className="flash" />} {/**when flash==true.. we put a div for the (css) */}
        </div>
      );
}

export default Game