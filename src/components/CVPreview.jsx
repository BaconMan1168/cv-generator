export default function CVPreview({resumeInfo, onResumeInfoChange}){
    let generalInfoPreview;
    let educationInfoPreview;
    let workExperiencePreview;
    let skillsPreview;

    for (let section in resumeInfo){
        let resumeSection = resumeInfo[section];
        if (Array.isArray(resumeSection)){
            if (section === "workExperience"){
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
            else if (section === "education"){
                let schoolArr = [<h1>Education</h1>];

                for (let i = 0; i < resumeSection.length; i++){
                    const singleDegree = (
                        <div>
                            <div>
                                <h2>{resumeSection[i]["Institution Name"]}</h2>
                                <h2>{`${resumeSection[i]["Start Date"]} - ${resumeSection[i]["End Date"]}`}</h2>
                            </div>
                            <h2>{`${resumeSection[i]["Field of Study"]}, ${resumeSection[i]["Degree"]}`}</h2>
                            <p>{resumeSection[i]["Academic Achievements"]}</p>
                        </div>
                    )

                    schoolArr.push(singleDegree);
                }

                educationInfoPreview = schoolArr;
            }
            else {
                let skillArr = resumeSection.map(skill => <li>{skill["Skill Name"]}</li>)
                skillsPreview = (
                    <div>
                        <h1>Skills</h1>
                        <ul>{skillArr}</ul>
                    </div>
                )
            }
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