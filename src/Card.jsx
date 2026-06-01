import picture from './assets/Aura.jpg';
function Card() {
    return (
        <div className="card">
            <img className="card-image" src={picture} alt="Beispielbild"></img>
            <h2 className="card-title">Name</h2>
            <p className="card-text">Beispieltext</p>
        </div>
    );
}

export default Card;