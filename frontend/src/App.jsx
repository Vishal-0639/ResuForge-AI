import './App.css';
import { BrowserRouter,Routes,Route} from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Features from './components/Features.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Footer from './components/Footer.jsx';
import ResumeBuilder from './pages/ResumeBuilder.jsx';

function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element = {
        <>
         <Navbar/>
         <Hero/>
         <Features/>
         <HowItWorks/>
         <Footer/>
        </>
      }/>
      <Route path='/builder' element = {
        <ResumeBuilder/>
      }
        />


    </Routes>
   </BrowserRouter>
    </>
  );
}

export default App;