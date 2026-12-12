import { useState, useEffect } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Project from "./components/Project";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Admin from "./components/Admin";

function App() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    if (window.location.pathname.replace(/\/$/, "") === "/admin") return;
    const sections = ["home", "about", "projects", "experience", "contact"];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset for navbar height

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Call once on mount
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (window.location.pathname.replace(/\/$/, "") === "/admin") {
    return <Admin />;
  }

  return (
    <>
      <div className="glowContainer">
        <div className="glowBlob1"></div>
        <div className="glowBlob2"></div>
      </div>
      <Navbar activeSection={activeSection} />
      <Hero />
      <About />

      <Project />
      <Education />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
