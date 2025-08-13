import InputField from "./InputField.jsx"

export default function FormSection({title, fields, value, onChange}){
    function handleFieldChange(fieldName, fieldValue){
        const updatedData = {...value, [fieldName]: fieldValue};
        onChange(updatedData);
    }

    return (
        <div>
            <h2>{title}</h2>
            {fields.map(q => 
                <InputField key={q.title} title={q.title} type={q.type} value={value[q.title] || ""} onChange={(val) => handleFieldChange(q.title.replace(/\s+/g, ""), val)} placeholder={q.placeholder} />
            )}
        </div>
        
    )
}