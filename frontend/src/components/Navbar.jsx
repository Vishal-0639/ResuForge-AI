import { useNavigate } from "react-router-dom";


function Navbar() {
    const nav = useNavigate();
    return (
        <nav>
            <div className="logo">
                ResuForge AI
            </div>

            <div className="nav-links">
                <a href="#home">Home</a>
                <a href="#features">Features</a>
                <a href="#how-it-works">How it Works</a>
            </div>

            <div className="nav-buttons">
                <button>Login</button>
                <button onClick={()=> nav('/builder')}>Get Started</button>
            </div>
        </nav>
    );
}

export default Navbar;