import InputField from "./InputField.jsx"
import { useState } from "react"

export default function FormSection({title, fields, onChange}){
    const [sectionData, setSectionData] = useState({});

    function handleFieldChange(fieldName, fieldValue){
        const updatedData = {...sectionData, [fieldName]: fieldValue};
        setSectionData(updatedData);
        onChange(updatedData);
    }

    return (
        <div>
            <h2>{title}</h2>
            {fields.map(q => 
                <InputField title={q.title} type={q.type} value={sectionData[q.title] || ""} onChange={(val) => handleFieldChange(q.title, val)} placeholder={q.placeholder} />
            )}
        </div>
        
    )
}