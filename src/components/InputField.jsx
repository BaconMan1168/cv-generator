

export default function InputField({name, type, value, onChange}){
    const nameNoSpace = name.replace(" ", "");


    if (type === "textarea"){
        return (
            <div key={nameNoSpace}>
                <div>
                    <label htmlFor={nameNoSpace}>{name + " "}</label>
                </div>
                <textarea id={nameNoSpace} value={value} onChange={e => onChange(e.target.value)}></textarea>
            </div>
        )
    }

    return (
        <div key={nameNoSpace}>
            <div>
                <label htmlFor={nameNoSpace}>{name + " "}</label>
            </div>
            <input type={type} id={nameNoSpace} value={value} onChange={e => onChange(e.target.value)} />
        </div>
    )
}