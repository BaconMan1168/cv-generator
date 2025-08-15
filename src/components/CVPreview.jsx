export default function CVPreview({resumeInfo, onResumeInfoChange}){
    let generalInfoPreview;
    let educationInfoPreview;
    let workExperiencePreview;


    let previewSections = [];
    for (let section in resumeInfo){
        let resumeSection = resumeInfo[section];
        if (Array.isArray(resumeSection) && section === "workExperience"){
            let jobArr = [<h1>Work Experience</h1>];

            for (let i = 0; i < resumeSection.length; i++){
                const singleJob = (
                    <div>
                        <div>
                            <h2>{resumeSection[i]["Company Name"]}</h2>
                            <h2>{`${resumeSection[i]["Start Date"]} - ${resumeSection[i]["End Date"]}`}</h2>
                        </div>
                        <h2>{resumeSection[i]["Job Title"]}</h2>
                        <p>{resumeSection[i]["Job Description"]}</p>
                    </div>
                )

                jobArr.push(singleJob);
            }
            
            workExperiencePreview = jobArr;
        }
        else {
            generalInfoPreview = (
                <div>
                    <h1>{resumeSection["Full Name"]}</h1>

                    <div>
                        <h2>Contact Info</h2>
                        <p>{resumeSection["Phone Number"]}</p>
                        <p>{resumeSection["Email"]}</p>
                        <p>{resumeSection["Location"]}</p>
                    </div>

                    <div>
                        <h2>Profile</h2>
                        <p>{resumeSection["Additional Information"]}</p>
                    </div>

                </div>
            )

            previewSections.push(generalInfoPreview);


            
        }
        
    }
}