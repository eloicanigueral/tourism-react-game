import {useEffect, useRef} from "react"; //useRef is to connect the real element (the audio file) with react
//i use Ref here to practise as well, i could do it without and only in game.jsx.. but the audio would start from the beggining everytime, 
//the "audio" wouldn't exist if muted==true

function Music({muted, setMuted}) {
  const audioRef = useRef(null); //it would be the document.getElementById from JS... we want an empty box which is the <audio>

  useEffect(()=>{ //each time "muted" changes, we execute this funcion
    audioRef.current.volume = 0.3;
    audioRef.current.muted = muted;
  }, [muted]);

  const toggle = ()=>{
    if (muted) audioRef.current.play(); //if it was muted, we play the sound and set muted to false
    else audioRef.current.pause();
    setMuted(!muted); //if it was playing and we set muted to true, as we edit the variable, useeffect is called and it mutes
  };

  return (
    <>
      <audio ref={audioRef} src="/audio/bgmusic.mp3" loop /> {/**here, with the ref, we connect the ref (empty box) with the audio (the src) */}
      <button className="mute" onClick={toggle}>{muted ? "🔇 Sound off" : "🔊 Sound on"}</button>
    </>
  );
}

export default Music;