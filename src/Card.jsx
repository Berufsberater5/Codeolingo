
function Card(props) {
    return (
        <div className="card">
            <img className="card-image" src={props.picture} alt="Beispielbild"></img>
            <h2 className="card-title">Name: {props.name}</h2>
            <p className="card-text">Beispieltext: {props.text}</p>
        </div>
    );
}

export default Card;