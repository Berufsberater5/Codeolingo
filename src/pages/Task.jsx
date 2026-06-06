import Editor from "../components/CodeEditor.jsx";

function Task() {

    const tasks = [
        "Erstelle eine Variable 'alter' und weise ihr die Zahl 25 zu.",
        "Erstelle eine Variable 'name' mit dem Text 'Anna'.",
        "Variable a ist 5. Variable b ist 10. Speichere die Summe in c.",
        "Variable gruss ist 'Hallo '. Variable wer ist 'Welt'. Verbinde beide in satz.",
        "Variable x ist 1. Ändere den Wert von x danach auf 2."
    ];

    return (
        <div>
            <header>
                <div>Hier ist eine Fortschrittsanzeige</div>
                <div>X</div>
            </header>
            <div>
                <div>
                    {tasks[0]}
                </div>
                <div>
                    CODE-EDITOR
                    <Editor />
                </div>
                <button>CHECK</button>
            </div>

        </div>
    );
}

export default Task;