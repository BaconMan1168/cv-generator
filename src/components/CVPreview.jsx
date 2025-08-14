export default function CVPreview({resumeInfo, onResumeInfoChange}){
    let generalInfoPreview;
    let educationInfoPreview;
    let workExperiencePreview;


    let previewSections = [];
    for (let section in resumeInfo){
        if (resumeInfo[section].isArray()){
            if (section === "workExperience"){
                for (let i = 0; i < resumeInfo[section].length; i++){
                    let sortedObj = Object.fromEntries(
                        workExperienceSortOrder.map(key => [key, resumeInfo[section][key]])
                    )
                    
                }
            }
            
        }
        else {
            const generalInfo = resumeInfo[section];
            generalInfoPreview = (
                <div>
                    <h1>{generalInfo["Full Name"]}</h1>

                    <div>
                        <h2>Contact Info</h2>
                        <p>{generalInfo["Phone Number"]}</p>
                        <p>{generalInfo["Email"]}</p>
                        <p>{generalInfo["Location"]}</p>
                    </div>

                    <div>
                        <h2>Profile</h2>
                        <p>{generalInfo["Additional Information"]}</p>
                    </div>

                </div>
            )


            
        }
        
    }
}