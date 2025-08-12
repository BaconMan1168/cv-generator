import InputField from "./InputField.jsx";

export default function FormSection({fields, value, onChange}){
    return (
        fields.map(q => 
            <InputField title={q.title} type={q.type} value={value} onChange={onChange} placeholder={q.placeholder} />
        )
    )
}