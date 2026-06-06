import { useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { oneDark } from '@codemirror/theme-one-dark';

function Editor() {
    const [code, setCode] = useState("");

    return (
        <CodeMirror
            value={code}
            height={"300px"}
            extensions={[javascript()]}
            placeholder={"Hier kannst du deinen Code eingeben..."}
            onChange={(value) => setCode(value)}
            theme ={oneDark}
        />
    );
}

export default Editor;