import FormSection from "./FormSection.jsx"

export default function WorkExperience({jobs, onJobChange}){
    const jobFields = [
        {title: "Job Title", type: "text", placeholder: "e.g Junior Developer"},
        {title: "Company Name", type: "text", placeholder: "e.g Apple"},
        {title: "Company Location", type: "text", placeholder: "City, Country"},
        {title: "Start Date", type:"date", placeholder:""},
        {title: "End Date", type:"date", placeholder:""},
        {title: "Job Description", type:"textarea", placeholder: ""}
    ]

    function updateJob(index, data){
        const updated = [...jobs];
        updated[index] = data;
        onJobChange(updated);
    }
    
    function addJob(){
        onJobChange([...jobs, {}])
    }

    return (
        <div>
            {jobs.map((job, index) => <FormSection key={`job-${index}`} title={`Job Experience ${index + 1}`} fields={jobFields} value={job} onChange={newData => updateJob(index, newData)} />)}
            <div>
                <button onClick={addJob}>Add Work Experience</button>
            </div>
        </div>
        
    )
}