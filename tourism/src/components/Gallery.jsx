
function Gallery({photos, onRemove}) { //unpack props
    return (
        <>
            <h3>Camera roll ({photos.length})</h3>
            <div className="rolls">
                {photos.map(p => (
                <div key={p.id} className="photo">    
                    <button className="X" onClick={() => onRemove(p.id)}>X</button>
                    <img src={p.place.img} alt={p.place.name} />
                    <strong>{p.place.name}</strong>
                    <p>{p.place.activity}</p>
                    {/*<button onClick={() => onRemove(p.id)}>Delete</button>*/}
                </div>
                ))}
            </div>
        </>
    );
}

export default Gallery;