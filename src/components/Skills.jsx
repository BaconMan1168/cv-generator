import FormSection from "./FormSection.jsx"

export default function Skills({skillList, onSkillChange}){
    const skillField = [{title: "Skill Name", type:"text", placeholder: "e.g React"}]

    function updateSkills(index, data){
        const updated = [...skillList];
        updated[index] = data;
        onSkillChange(updated);
    }

    function addSkill(){
        onSkillChange([...skillList, {}])
    }

    return (
        <div>
            <h1>Professional Skills</h1>
            {skillList.map((skill, index) => (
                <FormSection key={`skill-${index}`} title={`Skill ${index + 1}`} fields={skillField} value={skill} onChange={data => updateSkills(index, data)} />
            ))}
            <div>
                <button onClick={addSkill}>Add Skill</button>
            </div>
        </div>
    )
}