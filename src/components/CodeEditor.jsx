import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { java } from "@codemirror/lang-java";
import { oneDark } from '@codemirror/theme-one-dark';

// Wählt die passende CodeMirror-Spracherweiterung anhand des Sprachnamens.
function extensionForLanguage(language) {
    switch (String(language).toLowerCase()) {
        case "python":
            return python();
        case "java":
            return java();
        default:
            return javascript();
    }
}

function Editor({ value, onChange, language = "JavaScript", height = "300px" }) {
    return (
        <CodeMirror
            value={value}
            height={height}
            extensions={[extensionForLanguage(language)]}
            placeholder={"Hier kannst du deinen Code eingeben..."}
            onChange={onChange}
            theme={oneDark}
        />
    );
}

export default Editor;
