import { useState } from "react";

export function InputField({name}){
    const [inputText, setInputText] = useState("");

    function handleChange(e){
        setInputText(e.target.value);
    }

    return (
        <div key={name}>
            <label htmlFor={name}>{name}</label>
            <input type="text" id={name} value={inputText} onChange={handleChange} />
        </div>
    )
}