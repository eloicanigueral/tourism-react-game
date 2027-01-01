
function Gallery({photos, onRemove, onRemAll}) { //unpack props
    return (
        <>
            <h3>Camera roll ({photos.length})   <button onClick={onRemAll}>Delete all photos</button></h3>
    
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