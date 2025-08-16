export default function CVPreview({resumeInfo}){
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
                                <h2>{resumeSection[i]["Company Name"] || "Apple"}</h2>
                                <h2>{resumeSection[i]["Start Date"] && resumeSection[i]["End Date"] ? `${resumeSection[i]["Start Date"]} - ${resumeSection[i]["End Date"]}` : `25-12-2024 - 1-1-2025` }</h2>
                            </div>
                            <h2>{resumeSection[i]["Job Title"] || "Senior Developer"}</h2>
                            <p>{resumeSection[i]["Job Description"] || "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum"}</p>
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
                                <h2>{resumeSection[i]["Institution Name"] || "Stanford University"}</h2>
                                <h2>{resumeSection[i]["Start Date"] && resumeSection[i]["End Date"] ? `${resumeSection[i]["Start Date"]} - ${resumeSection[i]["End Date"]}` : `25-12-2024 - 1-1-2025` }</h2>
                            </div>
                            <h2>{resumeSection[i]["Field of Study"] && resumeSection[i]["Degree"] ? `${resumeSection[i]["Field of Study"]}, ${resumeSection[i]["Degree"]}` : "Data Science, Masters of Science"}</h2>
                            <p>{resumeSection[i]["Academic Achievements"] || "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum"}  </p>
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
                    <h1>{resumeSection["Full Name"] || "John Smith"}</h1>

                    <div>
                        <h2>Contact Info</h2>
                        <p>{resumeSection["Phone Number"] || "1234 5678"}</p>
                        <p>{resumeSection["Email"] || "exampleEmail@email.com"}</p>
                        <p>{resumeSection["Location"] || "Los Angeles, California"}</p>
                    </div>

                    <div>
                        <h2>Profile</h2>
                        <p>{resumeSection["Additional Information"] || "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum"}</p>
                    </div>

                </div>
            )
        }
    }

    return (
        <div>
            {generalInfoPreview}
            {educationInfoPreview}
            {workExperiencePreview}
            {skillsPreview}
        </div>
    )



}