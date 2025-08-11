import InputField from "./InputField.jsx";

export default function FormSection({ title, fields, data, onSectionChange }) {
    function updateField(name, value) {
        onSectionChange({ ...data, [name]: value });
    }

    return (
        <div>
            {title && <h2>{title}</h2>}
            {fields.map((field) => (
                <InputField
                key={field.name}
                name={field.name}
                type={field.type}
                value={data[field.name] || ""}
                onChange={(val) => updateField(field.name, val)}
                />
            ))}
        </div>
    );
}