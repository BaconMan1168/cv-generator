import FormSection from "./FormSection.jsx";

export default function Education({value, onChange}){
    const educationFields = [
        {title: "Institution Name", type:"text", placeholder:"Brown University"},
        {title: "Degree", type:"text", placeholder:"Bachelor of Science"},
        {title: "Field of Study", type:"text", placeholder:"e.g Data Science"},
        {title: "Start Date", type:"date", placeholder:""},
        {title: "End Date", type:"date", placeholder:""},
        {title: "Academic Achievements", type:"textarea", placeholder:""}
    ]

    return (
        <FormSection fields={educationFields} value={value} onChange={onChange} />
    )
}