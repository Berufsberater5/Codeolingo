function LevelButton({ className, onClick, disabled, id, ...rest }) {
    return (
        <button className={className} onClick={onClick} disabled={disabled} {...rest}>
            {disabled ? '🔒' : id}
        </button>
    );
}

export default LevelButton;
