// hardcoded map... 0  for water, 1 for X, 2 for X, 3 for X
const MAP = [
    [0,0,1,0],
    [0,2,0,0],
    [0,0,0,3],
]

function Game(){
    return (
        <div className="grid">
          {MAP.flat().map((type, i)=>( //flat aplana per tenir tot com una sola llista 
            <div key={i} className={`casella t${type}`} /> //pel css.. posem que es class casella, i assobre de tipus X (del color.. =tX)
            // el key es per saber quin elment estem tractant, per identificar lelement d la llista
          ))}
        </div>
      );
}

export default Game