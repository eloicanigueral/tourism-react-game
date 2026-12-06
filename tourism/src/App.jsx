import {useState} from 'react';
//State: Remember a value and "refresh" when changing -> info/value to memorize and show
//Ref: it stores a ref (dont understant so good...) -> elements we want to access directly
//Effect: to execute things when something happens -> sync an action with a component
import Game from "./components/Game"
import './App.css'

// Vull començar el projecte Cozy Tourism des de zero.
// Actua com si fossis el meu professor de React. Vull que m'ajudis pas a pas, sense avançar-te ni donar-me tot el codi de cop.
// Explica'm què fem, per què ho fem i quines alternatives tenim. Prioritza els conceptes que hem après a classe i ajuda'm a entendre useState, useRef i useEffect quan els necessitem.
// No vull simplement copiar i enganxar codi: vull aprendre mentre construïm el projecte.
// Comencem per preparar l'estructura del projecte i planificar els primers components.




function App() {
  const [count, setCount] = useState(0)

  const [photos, setPhotos] = useState([]);
  const addPhoto = (place) => setPhotos(prev => [...prev, { id: Date.now(), place }]);
  const removePhoto = (id) => setPhotos(prev => prev.filter(p => p.id !== id));
  
    return (
      <div>
        <h1>Visit Girona</h1>
        <p>Take selfies with the Girona emblematic sites</p>

        <section className="main">
          <div id='board'>
            prova
            <Game/>
          </div>

          <p>Move by clicking or keyboard arrows/ASWD</p>
          <p>Click the place or use WASD/arrows to get into</p>
        </section>

        <section className='camera'>
          <h3>Camera (nose com es diu el carrete...)</h3>
          {/* <Camera/> bueno.,.. seria carrete...*/}
          {/* aqui pues un component amb els diferents selfies i que al tocarlos pues sobri */}
        </section>

       <br/>

        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </div>
    );
}

export default App