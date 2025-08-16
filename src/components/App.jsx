import "../App.css";
import { useState } from "react";
import WorkExperience from "./WorkExperience";
import Education from "./Education";
import GeneralInfo from "./GeneralInfo";
import Skills from "./Skills.jsx"
import CVPreview from "./CVPreview.jsx"

export default function App() {
  const [resumeData, setResumeData] = useState({
    generalInfo: {}, //Stores general info data
    workExperience: [{}], //Stores jobs data (multiple)
    education: [{}], //Stores education data (multiple),
    skills: [{}]
  });

  return (
    <div>
      <h1>CV Builder</h1>

      <GeneralInfo
        generalInfo={resumeData.generalInfo}
        onGeneralInfoChange={(data) =>
          setResumeData((prev) => ({ ...prev, generalInfo: data }))
        }
      />

      <WorkExperience
        jobs={resumeData.workExperience}
        onJobChange={(data) =>
          setResumeData((prev) => ({ ...prev, workExperience: data }))
        }
      />

      <Education
        degrees={resumeData.education}
        onEducationChange={(data) =>
          setResumeData((prev) => ({ ...prev, education: data }))
        }
      />

      <Skills
        skillList={resumeData.skills}
        onSkillChange={data => 
          setResumeData(prev => ({...prev, skills: data}))
        }
      />

      <CVPreview 
        resumeInfo={resumeData}
      />

      

    </div>
  );
}