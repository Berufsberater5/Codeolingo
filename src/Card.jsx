import PropTypes from 'prop-types';
function Card({
    picture = "https://placehold.co/600x400",
    name = "platzhalter",
    text = "platzhalter 2"
}) {
    return (
        <div className="card">
            <img className="card-image" src={picture} alt="Beispielbild"></img>
            <h2 className="card-title">Name: {name}</h2>
            <p className="card-text">Beispieltext: {text}</p>
        </div>
    );
}
Card.propTypes = {
    picture: PropTypes.string,
    name: PropTypes.string,
    text: PropTypes.string
};

export default Card;