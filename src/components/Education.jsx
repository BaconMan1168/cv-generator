import FormSection from "./FormSection.jsx";

export default function Education({degrees, onEducationChange}){
    const educationFields = [
        {title: "Institution Name", type:"text", placeholder:"Brown University"},
        {title: "Degree", type:"text", placeholder:"Bachelor of Science"},
        {title: "Field of Study", type:"text", placeholder:"e.g Data Science"},
        {title: "Start Date", type:"date", placeholder:""},
        {title: "End Date", type:"date", placeholder:""},
        {title: "Academic Achievements", type:"textarea", placeholder:""}
    ]

    function updateDegree(index, data){
        const updated = [...degrees];
        updated[index] = data;
        onEducationChange(updated); //signal change to parent data
    }

    function addDegree(){
        onEducationChange([...degrees, {}])
    }

    return (
        <div>
            {degrees.map((degree, index) => (
               <FormSection key={`degree-${index}`} title={`Educational Experience ${index + 1}`} fields={educationFields} value={degree} onChange={data => updateDegree(index, data)} /> 
            ))}
            <div>
                <button onClick={addDegree}>Add Educational Experience</button>
            </div>
        </div>
        
    )
}