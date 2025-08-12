export default function InputField({title, type, value, onChange, placeholder}){
    const nameNoSpace = title.replace(" ", "");

    if (type === "textarea"){
        return (
            <div key={nameNoSpace}>
                <div>
                    <label htmlFor={nameNoSpace}>{title}</label>
                </div>
                <textarea id={nameNoSpace} value={value} onChange={onChange}></textarea>
            </div>
        )
    }
    else{
        return (
            <div key={nameNoSpace}>
                <div>
                    <label htmlFor={nameNoSpace}>{title}</label>
                </div>
                <input type={type} id={nameNoSpace} value={value} onChange={onChange} placeholder={placeholder} />
            </div>
        )
    }
}