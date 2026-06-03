import {useState} from "react";

function ColorPicker() {

    const [color, setColor] = useState("red");

    function handleColorChange(event) {
        setColor(event.target.value);

    }

    function setBackground(){
        document.body.style.backgroundColor = color;
    }

    return(
        <div>
            <div className="color-display" style={{backgroundColor: color}}>
                <p>Color: {color}</p>
            </div>
            <input  type="color" value={color} onChange={handleColorChange} />
        </div>
    );
}
export default ColorPicker;