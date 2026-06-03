import {useState} from "react";

function StateHookTest (){
    const [name, setName] = useState("Kein Name");
    const [age, setAge] = useState(0);
    const [isEmployed, setIsEmployed] = useState(false);
    const [payment, setPayment] = useState();
    const [shipping, setShipping] = useState("express");

    function updateName(){
        setName("Spongebob");
    }

    function increaseAge(){
        setAge(age + 1);
    }

    function decreaseAge(){
        setAge(age - 1);
    }

    const changeEmployment = () => {
        //if (isEmployed == true) {setIsEmployed(false); console.log(isEmployed)}
        //else if (isEmployed == false) {setIsEmployed(true); console.log(isEmployed)}
        setIsEmployed(!isEmployed);
    }

    function handleShipping(event){
        setShipping(event.target.value)
    }

    return (
        <div>
            <p>Name: {name}</p>
            <button className="buttonClickMe" onClick={updateName}>Name ändern</button>
            <p>Alter: {age}</p>
            <button className="buttonClickMe" onClick={increaseAge}>Alter erhöhen</button>
            <button className="buttonClickMe" onClick={decreaseAge}>Alter verringern</button>
            <p>Is Employed? {isEmployed ? "employed" : "not employed"}</p>
            <button className="buttonClickMe" onClick={changeEmployment}>Employment</button>

            <p>Payment method: {payment}</p>
            <select onChange={(e) => setPayment(e.target.value)}>
                <option value="">Select a payment method</option>
                <option value="creditCard">Credit Card</option>
                <option value="paypal">PayPal</option>
                <option value="bankTransfer">Bank Transfer</option>
            </select>

            <p>Shipping method: {shipping}</p>
            <label>
                <input type="radio" value="standard" checked={shipping === "standard"} onChange={handleShipping} />
                Standard Shipping
            </label>
            <label>
                <input type="radio" value="express" checked={shipping === "express"} onChange={handleShipping} />
                Express Shipping
            </label>
        </div>
    );
}
export default StateHookTest;