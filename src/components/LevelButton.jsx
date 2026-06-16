
function LevelButton(props){

    return(
        <>
            <button
                className={props.className ? props.className : 'levelButton'}
                onClick={props.onClick}
                disabled={props.disabled}
            >
                {props.disabled ? '🔒' : props.id}
            </button>
        </>
    );
}

export default LevelButton;
