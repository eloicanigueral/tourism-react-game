import {useState} from 'react';
import Game from "./components/Game"
import Gallery from "./components/Gallery";
import Music from "./components/Music"
import './App.css'



let imgID=0; //outside because we want to mantain its value, inside the function it would pick the value of 1 every time

function App() {
  const [muted, setMuted] = useState(true);
  const [photos, setPhotos]=useState([]); //photos is the variable
  
  const addPhoto = (place)=>
      setPhotos((prev) => //prev is the "photos" value (like all the array) //with the image given, add it to the list
        [...prev, {id: imgID++, place}]);  //...prev copies all what we had on the list and then we add a new "pair" 
  const removePhoto = (id)=>setPhotos(prev => prev.filter(p => p.id !== id)); //filter keeps all we specified (all ids different as id...)
  const removeAll = () => setPhotos([]);

    return (
      <div>
        <Music muted={muted} setMuted={setMuted}/>
        <h1>Visit Girona</h1>
        <p>Take selfies with the Girona emblematic sites</p>

          <Game onSelfie={addPhoto} muted={muted}/>
          <br></br>
          <p>Move by clicking or keyboard arrows/ASWD</p>
          <button onClick={removeAll}>Delete all photos</button>
          <Gallery photos={photos} onRemove={removePhoto}/>


       <br/>
      </div>
    );
}

export default App