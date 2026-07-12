import styles from "../styles/Navbar.module.css";

function Navbar({ activeSection }) {
  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ];

  const handleNavClick = (id) => {
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = "/cv.pdf";
    link.download = "Amit_Kumar_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <nav className={styles.navbar}>
      <div 
        className={styles.logo}
        onClick={() => handleNavClick("home")}
      >
        AK
      </div>

      <ul className={styles.navLinks}>
        {navItems.map((item) => (
          <li
            key={item.id}
            className={activeSection === item.id ? styles.active : ""}
            onClick={() => handleNavClick(item.id)}
          >
            {item.label}
          </li>
        ))}
      </ul>

      <button 
        className={styles.cvBtn}
        onClick={handleDownloadCV}
      >
        ↓ Download CV
      </button>
    </nav>
  );
}

export default Navbar;