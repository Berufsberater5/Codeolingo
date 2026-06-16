import { useState } from "react";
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
    // Falls kein value/onChange übergeben wird, verwaltet die Komponente
    // ihren eigenen State (Rückwärtskompatibilität).
    const [internal, setInternal] = useState("");
    const isControlled = value !== undefined && onChange !== undefined;
    const code = isControlled ? value : internal;
    const handleChange = isControlled ? onChange : setInternal;

    return (
        <CodeMirror
            value={code}
            height={height}
            extensions={[extensionForLanguage(language)]}
            placeholder={"Hier kannst du deinen Code eingeben..."}
            onChange={handleChange}
            theme={oneDark}
        />
    );
}

export default Editor;
