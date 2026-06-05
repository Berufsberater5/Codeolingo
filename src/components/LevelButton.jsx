
function LevelButton(props){

    return(
        <>
            <button className={props.className ? props.className : 'levelButton'}>{props.id}</button>
        </>
    );
}

export default LevelButton;