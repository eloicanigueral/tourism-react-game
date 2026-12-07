import {useState} from 'react';
//State: Remember a value and "refresh" when changing -> info/value to memorize and show
//Ref: it stores a ref (dont understant so good...) -> elements we want to access directly
//Effect: to execute things when something happens -> sync an action with a component
import Game from "./components/Game"
import Gallery from "./components/Gallery";
import './App.css'

// Vull començar el projecte Cozy Tourism des de zero.
// Actua com si fossis el meu professor de React. Vull que m'ajudis pas a pas, sense avançar-te ni donar-me tot el codi de cop.
// Explica'm què fem, per què ho fem i quines alternatives tenim. Prioritza els conceptes que hem après a classe i ajuda'm a entendre useState, useRef i useEffect quan els necessitem.
// No vull simplement copiar i enganxar codi: vull aprendre mentre construïm el projecte.
// Comencem per preparar l'estructura del projecte i planificar els primers components.



let imgID=0; //outside because we want to mantain its value, inside the function it would pick the value of 1 every time

function App() {
  const [photos, setPhotos]=useState([]); //photos es la variable.. i taraves de setPhotos editem la variable iiii s'avisa a React pq repinit (nose del tot si es aixi pero diria q si)
  const addPhoto = (place)=>
      setPhotos(prev => 
    //     prev.some(p => p.place.name === place.name) //el some es com un find.. pero amb una condicio
    //     ? prev
    //     : [...prev, { id: nextId++, place }]
    // );
           [...prev, {id: imgID++, place}]); //with the image given, add it to the list \\ ...prev copies all what we had on the list and add a new one
  const removePhoto = (id)=>setPhotos(prev => prev.filter(p => p.id !== id)); //filter keeps all we specified (all ids different as id...)
  const removeAll = () => setPhotos([]);

    return (
      <div>
        <h1>Visit Girona</h1>
        <p>Take selfies with the Girona emblematic sites</p>

        <section className="main">
          <p>Move by clicking or keyboard arrows/ASWD</p>
          <p>Click the place or use WASD/arrows to get into</p>

          <Game onSelfie={addPhoto}/>

          <button onClick={removeAll}>Delete all photos</button>

          <Gallery photos={photos} onRemove={removePhoto}/>
        </section>


       <br/>
      </div>
    );
}

export default App