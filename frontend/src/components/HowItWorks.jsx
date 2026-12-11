function HowItWorks() {
    const steps = [
  {
    id: 1,
    title: "Enter Your Details",
    description: "Add your personal information, education, skills and experience."
  },
  {
    id: 2,
    title: "Build With AI",
    description: "Get AI-powered suggestions to improve your resume content."
  },
  {
    id: 3,
    title: "Download Your Resume",
    description: "Review your ATS-friendly resume and download it as a PDF."
  }
];
  return (
    <section className="how-it-works" id="how-it-works">
      <div className="how-heading">
        <h2>How ResuForge AI Works</h2>
        <p>Create your professional resume in three simple steps.</p>
      </div>

      <div className="steps-container">
        {steps.map((step) => (
            <div className="step-card" key={step.id}>
                <span className="step-number">{step.id}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>


            </div>
        ))}
       
      </div>
    </section>
  );
}

export default HowItWorks;