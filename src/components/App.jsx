import "../App.css";
import { useState } from "react";
import WorkExperience from "./WorkExperience";
import Education from "./Education";
import GeneralInfo from "./GeneralInfo";

export default function App() {
  const [resumeData, setResumeData] = useState({
    generalInfo: {},
    workExperience: [{}],
    education: [{}]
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
        onJobsChange={(data) =>
          setResumeData((prev) => ({ ...prev, workExperience: data }))
        }
      />

      <Education
        education={resumeData.education}
        onEducationChange={(data) =>
          setResumeData((prev) => ({ ...prev, education: data }))
        }
      />

    </div>
  );
}