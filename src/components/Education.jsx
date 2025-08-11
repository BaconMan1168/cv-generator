import FormSection from "./FormSection";

export default function Education({ education, onEducationChange }) {
  const educationFields = [
    { name: "School Name", type: "text" },
    { name: "Degree", type: "text" },
    { name: "Field of Study", type: "text" },
    { name: "Start Date", type: "date" },
    { name: "End Date", type: "date" },
    { name: "Academic Achievements", type: "textarea" }
  ];

  function updateDegree(index, data) {
    const updated = [...education];
    updated[index] = data;
    onEducationChange(updated);
  }

  function addDegree() {
    onEducationChange([...education, {}]);
  }

  return (
    <div>
      {education.map((degree, index) => (
        <FormSection
          key={index}
          title={`Education ${index + 1}`}
          fields={educationFields}
          data={degree}
          onSectionChange={(data) => updateDegree(index, data)}
        />
      ))}
      <button type="button" onClick={addDegree}>
        Add Education
      </button>
    </div>
  );
}