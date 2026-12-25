
function Gallery({photos, onRemove}) { //unpack props
    return (
        <section className='camera'>
            <h3>Camera roll ({photos.length})</h3>
            <div className="rolls">
    {photos.map(p => (
      <div key={p.id} className="photo">
        <button className="X" onClick={() => onRemove(p.id)}>X</button>
        <img src={p.place.img} alt={p.place.name} />
        <strong>{p.place.name}</strong>
        <p>{p.place.activity}</p>
        <button onClick={() => onRemove(p.id)}>Delete</button>
      </div>
    ))}
  </div>
            {/* {photos.map(p => (
                <div key={p.id} className="photo"> {/*pq clasName??/}
                <p>Selfie {p.place.name} <span/></p>
                <img src={p.place.img} alt={p.place.name} width="150" />
                <button onClick={() => onRemove(p.id)}>Delete</button>
            </div>
            ))}
            {/* <Camera/> bueno.,.. seria carrete...
            aqui pues un component amb els diferents selfies i que al tocarlos pues sobri */}
        </section>
    );
}

export default Gallery;