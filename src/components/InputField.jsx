import { useState } from "react";

export default function InputField({name, type}){
    const [inputText, setInputText] = useState("");
    const nameNoSpace = name.replace(" ", "");

    function handleChange(e){
        setInputText(e.target.value);
    }

    if (type === "textarea"){
        return (
            <div key={nameNoSpace}>
                <div>
                    <label htmlFor={nameNoSpace}>{name + " "}</label>
                </div>
                <textarea id={nameNoSpace} value={inputText} onChange={handleChange}></textarea>
            </div>
        )
    }
    
    return (
        <div key={nameNoSpace}>
            <div>
                <label htmlFor={nameNoSpace}>{name + " "}</label>
            </div>
            <input type={type} id={nameNoSpace} value={inputText} onChange={handleChange} />
        </div>
    )
}