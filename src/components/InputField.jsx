export default function InputField({title, type, value, onChange, placeholder}){
    const nameNoSpace = title.replace(/\s+/g, "");

    function handleChange(e){
        onChange(e.target.value);
    }

    if (type === "textarea"){
        return (
            <div>
                <div>
                    <label htmlFor={nameNoSpace}>{title}</label>
                </div>
                <textarea id={nameNoSpace} value={value} onChange={(e) => handleChange(e)}></textarea>
            </div>
        )
    }
    else{
        return (
            <div>
                <div>
                    <label htmlFor={nameNoSpace}>{title}</label>
                </div>
                <input type={type} id={nameNoSpace} value={value} onChange={(e) => handleChange(e)} placeholder={placeholder} />
            </div>
        )
    }
}