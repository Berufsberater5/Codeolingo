
function Startpage() {
    return (
        <div className="startpage-container">
            <div className="startpage-headline">Codeolingo <span className="startpage-ai">AI</span></div>
            <div className="startpage-dropdownContainer">
                <label className="startpage-dropdownLabel">Programmiersprache:</label>
                <select className="startpage-dropdown">
                    <option value="javascript">JavaScript</option>
                    <option value="python">Python</option>
                    <option value="java">Java</option>
                    <option value="csharp">C#</option>
                </select>
            </div>
            <button className="startpage-button">Start</button>
        </div>
    );
}
export default Startpage;