
import FormSection from "./FormSection";

export default function WorkExperience({jobs, onJobsChange}) {
    const workFields = [
        { name: "Job Title", type: "text" },
        { name: "Company Name", type: "text" },
        { name: "Company Location", type: "text" },
        { name: "Start Date", type: "date" },
        { name: "End Date", type: "date" },
        { name: "Job Description", type: "textarea" }
    ];

    function updateJob(index, data){
        const updated = [...jobs];
        updated[index] = data;
        onJobsChange(updated);
    }

    function addJob(){
        onJobsChange([...jobs, {}]);
    }

    return (
        <div>
            {jobs.map((job, index) => (
                <FormSection
                key={index}
                title={`Job ${index + 1}`}
                fields={workFields}
                data={job}
                onSectionChange={(data) => updateJob(index, data)}
                />
            ))}
            <button type="button" onClick={addJob}>Add Job</button>
        </div>
    );
}