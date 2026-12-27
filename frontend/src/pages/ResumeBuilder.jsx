import Experience from "../components/Experience";

import { useRef, useState } from "react";

function emptyEducation(id) {
  return {
    id,
    institution: "",
    degree: "",
    startYear: "",
    endYear: "",
    cgpa: ""
  };
}

function ResumeBuilder() {

  const [experiences, setExperiences] = useState([
    {
      id: 1,
      company: "",
      role: "",
      startDate: "",
      endDate: "",
      currentlyWorking: false,
      description: ""
    }
  ]);

  // PERSONAL DETAILS STATE
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [summary, setSummary] = useState("");
  const [error, setError] = useState("");

  // SKILLS STATE

  const [skills, setSkills] = useState([]);
  const [skillinput, setSkillinput] = useState("");

  // EDUCATION STATE

  const [education, setEducation] = useState([
    emptyEducation(1)
  ]);

  const nextId = useRef(2);

  // HANDLE EDUCATION CHANGES

  function handleEducationChange(id, e) {
    const { name, value } = e.target;

    setEducation((entries) =>
      entries.map((edu) =>
        edu.id === id
          ? { ...edu, [name]: value }
          : edu
      )
    );
  }

  // ADD EDUCATION

  function addEducation() {
    const entry = emptyEducation(nextId.current);

    nextId.current += 1;

    setEducation((entries) => [...entries, entry]);
  }

  // REMOVE EDUCATION

  function removeEducation(id) {
    setEducation((entries) =>
      entries.filter((edu) => edu.id !== id)
    );
  }

  // ADD SKILL

  function addSkill() {
    const newSkill = skillinput.trim();

    if (newSkill === "") {
      setError("Enter a skill");
      return;
    }

    if (
      skills.some(
        (skill) =>
          skill.toLowerCase() === newSkill.toLowerCase()
      )
    ) {
      setError("Skill already exists");
      return;
    }

    setSkills((prev) => [...prev, newSkill]);
    setSkillinput("");
    setError("");
  }

  // REMOVE SKILL

  function removeSkill(skillToRemove) {
    setSkills((prev) =>
      prev.filter((skill) => skill !== skillToRemove)
    );

    setError("");
  }

  // FILTER EMPTY EDUCATION ENTRIES

  const filledEducation = education.filter(
    (edu) =>
      edu.institution.trim() ||
      edu.degree.trim() ||
      edu.startYear ||
      edu.endYear ||
      edu.cgpa
  );

  const filledExperiences = experiences.filter(
    (exp) =>
      exp.company.trim() ||
      exp.role.trim() ||
      exp.startDate ||
      exp.endDate ||
      exp.description.trim()
  );

  // FORM VALIDATION

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (name.trim() === "") {
      setError("Name cannot be empty");
      return;
    }

    if (email.trim() === "") {
      setError("Email cannot be empty");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setError("Enter a valid email");
      return;
    }

    if (phone.trim() === "") {
      setError("Phone number cannot be empty");
      return;
    }

    if (summary.trim() === "") {
      setError("Professional summary cannot be empty");
      return;
    }

    for (const edu of filledEducation) {
      if (
        edu.startYear &&
        edu.endYear &&
        Number(edu.endYear) < Number(edu.startYear)
      ) {
        setError("End year cannot be earlier than start year");
        return;
      }
    }

    for (const exp of filledExperiences) {
      if (!exp.currentlyWorking && exp.startDate && exp.endDate &&
          exp.endDate < exp.startDate) {
        setError("Experience end date cannot be before start date");
        return;
      }
    }

    console.log("Resume Details:", {
      name,
      email,
      phone,
      summary,
      education: filledEducation,
      skills,
      experiences: filledExperiences
    });

    alert("Resume details validated successfully!");
  }

  return (
    <div className="builder-page">

      <div className="builder-heading">
        <h1>Resume Builder</h1>
        <p>Let's build your professional resume!</p>
      </div>

      <div className="builder-container">

        {/* LEFT SIDE - FORM */}

        <div className="form-section">

          <h2>Enter Your Details</h2>

          <form onSubmit={handleSubmit}>

            {/* PERSONAL DETAILS */}

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            <textarea
              placeholder="Professional Summary"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />

            {/* EDUCATION SECTION */}

            <div className="education-section">

              <h3>Education</h3>

              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="education-entry"
                >

                  <input
                    type="text"
                    name="institution"
                    placeholder="Institution Name"
                    value={edu.institution}
                    onChange={(e) =>
                      handleEducationChange(edu.id, e)
                    }
                  />

                  <input
                    type="text"
                    name="degree"
                    placeholder="Degree"
                    value={edu.degree}
                    onChange={(e) =>
                      handleEducationChange(edu.id, e)
                    }
                  />

                  <input
                    type="number"
                    name="startYear"
                    placeholder="Start Year"
                    value={edu.startYear}
                    onChange={(e) =>
                      handleEducationChange(edu.id, e)
                    }
                  />

                  <input
                    type="number"
                    name="endYear"
                    placeholder="End Year"
                    value={edu.endYear}
                    onChange={(e) =>
                      handleEducationChange(edu.id, e)
                    }
                  />

                  <input
                    type="number"
                    name="cgpa"
                    placeholder="CGPA"
                    step="0.01"
                    min="0"
                    value={edu.cgpa}
                    onChange={(e) =>
                      handleEducationChange(edu.id, e)
                    }
                  />

                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => removeEducation(edu.id)}
                  >
                    Remove Education
                  </button>

                </div>
              ))}

              <button
                type="button"
                className="add-btn"
                onClick={addEducation}
              >
                + Add Education
              </button>

            </div>

            {/* SKILLS SECTION */}

            <div className="skills-section">

              <h3>Skills</h3>

              <div className="skill-input-container">

                <input
                  type="text"
                  placeholder="Enter a skill"
                  name="skill"
                  value={skillinput}
                  onChange={(e) =>
                    setSkillinput(e.target.value)
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addSkill();
                    }
                  }}
                />

                <button
                  type="button"
                  className="add-skill-btn"
                  onClick={addSkill}
                >
                  + Add Skill
                </button>

              </div>

              {/* DISPLAY ADDED SKILLS */}

              <div className="skills-list">

                {skills.map((skill) => (
                  <div
                    key={skill}
                    className="skill-tag"
                  >

                    <span>{skill}</span>

                    <button
                      type="button"
                      className="remove-skill-btn"
                      aria-label={`Remove ${skill}`}
                      onClick={() => removeSkill(skill)}
                    >
                      ×
                    </button>

                  </div>
                ))}

              </div>

            </div>
            <Experience
              experiences={experiences}
              setExperiences={setExperiences}
            />

            {/* ERROR MESSAGE */}

            {error && (
              <p className="error-message" role="alert">
                {error}
              </p>
            )}

            {/* SUBMIT BUTTON */}

            <button type="submit">
              Validate Details
            </button>

          </form>

        </div>

        {/* RIGHT SIDE - LIVE PREVIEW */}

        <div className="preview-section">

          <h2>Resume Preview</h2>

          {/* PERSONAL DETAILS PREVIEW */}

          <h1>{name || "Your Name"}</h1>

          <p>{email || "Your Email"}</p>

          <p>{phone || "Your Phone Number"}</p>

          <h3>Professional Summary</h3>

          <p>
            {summary ||
              "Your professional summary will appear here."}
          </p>

          {/* EDUCATION PREVIEW */}

          <h3>Education</h3>

          {filledEducation.length === 0 && (
            <p>Your education will appear here.</p>
          )}

          {filledEducation.map((edu) => (
            <div
              key={edu.id}
              className="education-preview"
            >

              {edu.institution && (
                <h4>{edu.institution}</h4>
              )}

              {edu.degree && (
                <p>{edu.degree}</p>
              )}

              {(edu.startYear || edu.endYear) && (
                <p>
                  {[edu.startYear, edu.endYear]
                    .filter(Boolean)
                    .join(" - ")}
                </p>
              )}

              {edu.cgpa && (
                <p>CGPA: {edu.cgpa}</p>
              )}

            </div>
          ))}

          {/* SKILLS PREVIEW */}

          <h3>Skills</h3>

          {skills.length === 0 && (
            <p>Your skills will appear here.</p>
          )}

          <div className="skills-preview-container">

            {skills.map((skill) => (
              <span
                key={skill}
                className="skill-preview"
              >
                {skill}
              </span>
            ))}

          </div>

          <h3>Work Experience</h3>
          {filledExperiences.length === 0 && (
            <p>Your work experience will appear here.</p>
          )}

          {filledExperiences.map((exp) => (
            <div key={exp.id} className="experience-preview">
              {exp.role && <h4>{exp.role}</h4>}
              {exp.company && (
                <p className="experience-company">{exp.company}</p>
              )}
              {(exp.startDate || exp.endDate || exp.currentlyWorking) && (
                <p className="experience-duration">
                  {[exp.startDate, exp.currentlyWorking ? "Present" : exp.endDate]
                    .filter(Boolean)
                    .join(" - ")}
                </p>
              )}
              {exp.description && (
                <p className="experience-description">{exp.description}</p>
              )}
            </div>
          ))}
          

        </div>

      </div>

    </div>
  );
}

export default ResumeBuilder;