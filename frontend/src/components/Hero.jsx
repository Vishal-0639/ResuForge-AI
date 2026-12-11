import resume from '../assets/resume.jpeg';
import { useNavigate } from 'react-router-dom';

function Hero() {
    const nav = useNavigate();
    return (
        <section className="hero" id="home">

            <div className="hero-content">

                <h1>
                    Build a Resume That Gets You Hired.
                </h1>

                <p>
                    Create professional, ATS-friendly resumes
                    with the power of AI. Stand out and get
                    closer to your dream job.
                </p>

                <div className="hero-buttons">
                    <button onClick={() => nav('/builder')}>Create My Resume</button>
                    <button>Explore Templates</button>
                </div>

            </div>

            <div className="hero-image">
                <img src={resume} alt="Resume Preview" />
            </div>

        </section>
    );
}

export default Hero;