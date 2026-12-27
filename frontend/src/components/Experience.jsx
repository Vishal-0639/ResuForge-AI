function Experience({ experiences, setExperiences }) {

  // HANDLE INPUT CHANGES

  function handleExperienceChange(id, e) {
    const { name, value, type, checked } = e.target;

    setExperiences((prev) =>
      prev.map((exp) => {

        if (exp.id !== id) {
          return exp;
        }

        if (name === "currentlyWorking" && checked) {
          return {
            ...exp,
            currentlyWorking: true,
            endDate: ""
          };
        }

        return {
          ...exp,
          [name]: type === "checkbox" ? checked : value
        };
      })
    );
  }

  // ADD EXPERIENCE

  function addExperience() {
    const newExperience = {
      id: crypto.randomUUID(),
      company: "",
      role: "",
      startDate: "",
      endDate: "",
      currentlyWorking: false,
      description: ""
    };

    setExperiences((prev) => [...prev, newExperience]);
  }

  // REMOVE EXPERIENCE

  function removeExperience(id) {
    setExperiences((prev) =>
      prev.filter((exp) => exp.id !== id)
    );
  }

  return (
    <div className="experience-section">

      <h3>Work Experience</h3>

      {experiences.map((exp) => (
        <div key={exp.id} className="experience-entry">

          {/* COMPANY NAME */}

          <input
            type="text"
            name="company"
            placeholder="Company Name"
            value={exp.company}
            onChange={(e) =>
              handleExperienceChange(exp.id, e)
            }
          />

          {/* JOB ROLE */}

          <input
            type="text"
            name="role"
            placeholder="Job Role"
            value={exp.role}
            onChange={(e) =>
              handleExperienceChange(exp.id, e)
            }
          />

          {/* START AND END DATE */}

          <div className="experience-dates">

            <label>
              Start Date

              <input
                type="month"
                name="startDate"
                value={exp.startDate}
                onChange={(e) =>
                  handleExperienceChange(exp.id, e)
                }
              />
            </label>

            <label>
              End Date

              <input
                type="month"
                name="endDate"
                value={exp.endDate}
                min={exp.startDate}
                disabled={exp.currentlyWorking}
                onChange={(e) =>
                  handleExperienceChange(exp.id, e)
                }
              />
            </label>

          </div>

          {/* CURRENTLY WORKING */}

          <label className="checkbox-label">

            <input
              type="checkbox"
              name="currentlyWorking"
              checked={exp.currentlyWorking}
              onChange={(e) =>
                handleExperienceChange(exp.id, e)
              }
            />

            Currently Working Here

          </label>

          {/* JOB DESCRIPTION */}

          <textarea
            name="description"
            placeholder="Describe your responsibilities and achievements"
            value={exp.description}
            onChange={(e) =>
              handleExperienceChange(exp.id, e)
            }
          />

          {/* REMOVE EXPERIENCE */}

          <button
            type="button"
            className="remove-experience-btn"
            onClick={() => removeExperience(exp.id)}
          >
            Remove Experience
          </button>

        </div>
      ))}

      {/* ADD EXPERIENCE */}

      <button
        type="button"
        className="add-experience-btn"
        onClick={addExperience}
      >
        + Add Experience
      </button>

    </div>
  );
}

export default Experience;