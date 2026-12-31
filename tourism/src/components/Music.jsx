import {useEffect, useRef} from "react"; //useRef is to ....-------------------

function Music({muted, setMuted}) {
  const audioRef = useRef(null);

  useEffect(()=>{ //everytime "muted" changes, we execute this funcion
    audioRef.current.volume = 0.3;
    audioRef.current.muted = muted;
  }, [muted]);

  const toggle = ()=>{
    if (muted) audioRef.current.play(); //if it was muted, we play the sound and set muted to false
    setMuted(!muted); //if it was playing and we set muted to true, as we edit the variable, useeffect is called and it mutes
  };

  return (
    <>
      <audio ref={audioRef} src="/audio/bgmusic.mp3" loop />
      <button onClick={toggle}>{muted ? "🔇 Sound off" : "🔊 Sound on"}</button>
    </>
  );
}

export default Music;