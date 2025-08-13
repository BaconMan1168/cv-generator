import FormSection from "./FormSection.jsx";

export default function GeneralInfo({generalInfo, onGeneralInfoChange}){
    const generalFields = [
        {title: "Full Name", type: "text", placeholder: "e.g John Smith"},
        {title: "Date of Birth", type: "date", placeholder: ""},
        {title: "Email", type:"email", placeholder: "e.g example@email.com"},
        {title: "Phone Number", type:"tel", placeholder: "e.g 12345678"},
        {title: "Citizenship", type:"text", placeholder: "e.g United States"},
        {title: "Location", type:"text", placeholder: "City, Country"},
        {title: "Additional Information", type:"textarea", placeholder: ""}
    ]

    return (
        <FormSection title="General Info" fields={generalFields} value={generalInfo} onChange={onGeneralInfoChange} />
    )
}