import InputField from "./InputField.jsx";

export default function GeneralInfo(){
    return (
        <div>
            <InputField name="Full Name" type="text" />
            <InputField name="Email" type="email" />
            <InputField name="Phone Number" type="tel" />
            <InputField name="Location" type="text" />
            <InputField name="Professional Summary" type="textarea" />
        </div>
        
    )
}