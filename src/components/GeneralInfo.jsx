import FormSection from "./FormSection.jsx"

export default function GeneralInfo({ generalInfo, onGeneralInfoChange }) {
    const generalFields = [
    { name: "Full Name", type: "text" },
    { name: "Email", type: "email" },
    { name: "Phone Number", type: "tel" },
    { name: "Location", type: "text" },
    { name: "Professional Summary", type: "textarea" }
    ];

    return (
        <FormSection
            title="General Information"
            fields={generalFields}
            data={generalInfo}
            onSectionChange={onGeneralInfoChange}
        />
    );
}