import { useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { oneDark } from '@codemirror/theme-one-dark';

function Editor() {
    const [code, setCode] = useState("let x = 15;");

    return (
        <CodeMirror
            value={code}
            height="300px"
            extensions={[javascript()]}
            onChange={(value) => setCode(value)}
            theme ={oneDark}
        />
    );
}

export default Editor;