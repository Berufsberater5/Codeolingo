import Editor from "../components/CodeEditor.jsx";
import style from './Task.module.css'

function Task() {

    const tasks = [
        "Erstelle eine Variable 'alter' und weise ihr die Zahl 25 zu.",
        "Erstelle eine Variable 'name' mit dem Text 'Anna'.",
        "Variable a ist 5. Variable b ist 10. Speichere die Summe in c.",
        "Variable gruss ist 'Hallo '. Variable wer ist 'Welt'. Verbinde beide in satz.",
        "Variable x ist 1. Ändere den Wert von x danach auf 2."
    ];

    return (
        <div className={style.taskContainer}>
            <header className={style.taskHeader}>
                <div className={style.taskProgress}>Hier ist eine Fortschrittsanzeige</div>
                <div className={style.taskProgressIndicator}>X</div>
            </header>
            <div className={style.taskBody}>
                <div className={style.taskTaskText}>
                    {tasks[0]}
                </div>
                <div className={style.taskEditorSection}>
                    <label className={style.taskEditorLabel}>CODE-EDITOR</label>
                    <div className={style.taskEditorWrapper}>
                        <Editor />
                    </div>
                </div>
                <button className={style.taskCheckButton}>CHECK</button>
            </div>

        </div>
    );
}

export default Task;