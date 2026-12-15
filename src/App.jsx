
import { useState } from "react";
import {
  Mail,
  ArrowUpRight,
  Download,
  Menu,
  X,
  Code2,
} from "lucide-react";
import { motion } from "framer-motion";
import "./App.css";
import Enhancements from "./components/Enhancements";
import Highlights from "./components/Highlights";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { GithubIcon, LinkedinIcon } from "./components/SocialIcons";

const navigation = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Education",
  "Contact",
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        KB<span></span>
      </a>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        {navigation.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={() => setMenuOpen(false)}
          >
            {item}
          </a>
        ))}
      </div>

      <a href="#contact" className="nav-contact">
        Let's Talk <ArrowUpRight size={16} />
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="availability">
          <span className="status-dot"></span>
          Available for opportunities
        </div>

        <p className="hero-greeting">HELLO, I'M</p>

        <h1>
          Kaarthikeyan
          <br />
          <span>B</span>
        </h1>

        <h2>
          Software Engineer
        </h2>

        <p className="hero-description">
          Final-year Information Technology student with a strong foundation in
          C, Java, DSA, OOP, and software engineering fundamentals. Experienced
          in building REST APIs, integrating SQL &amp; NoSQL databases, and
          developing full-stack applications.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-button">
            Explore My Work <ArrowUpRight size={18} />
          </a>

          <a
            href="/Kaarthikeyan_B resume.pdf"
            className="secondary-button"
            target="_blank"
            rel="noreferrer"
          >
            Download Resume <Download size={17} />
          </a>
        </div>

        <div className="social-links">
          <span>CONNECT WITH ME</span>

          <a
            href="https://github.com/karthi07-com"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <GithubIcon />
          </a>

          <a
            href="https://www.linkedin.com/in/kaarthikeyan-b-aba450227/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedinIcon />
          </a>

          <a href="mailto:karthigamer31@gmail.com" aria-label="Email">
            <Mail />
          </a>
        </div>
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="visual-glow"></div>

        <div className="code-card">
          <div className="code-header">
            <div className="window-dots">
              <i></i><i></i><i></i>
            </div>
            <span>developer.js</span>
          </div>

          <div className="code-content">
            <p><span className="code-purple">const</span> developer = {"{"}</p>
            <p className="indent">name: <span className="code-green">"Kaarthikeyan B"</span>,</p>
            <p className="indent">role: <span className="code-green">"Software Engineer"</span>,</p>
            <p className="indent">languages: [<span className="code-green">"C"</span>, <span className="code-green">"Java"</span>, <span className="code-green">"JavaScript"</span>, <span className="code-green">"SQL"</span>],</p>
            <p className="indent">web: [<span className="code-green">"React.js"</span>, <span className="code-green">"Node.js"</span>, <span className="code-green">"Express.js"</span>],</p>
            <p className="indent">databases: [<span className="code-green">"MySQL"</span>, <span className="code-green">"MongoDB"</span>],</p>
            <p>{"}"}</p>
            <br />
          </div>

          <div className="code-footer">
            <Code2 size={15} /> Always learning. Always building.
          </div>
        </div>

        <div className="floating-tag tag-one">React.js</div>
        <div className="floating-tag tag-two">Java</div>
        <div className="floating-tag tag-three">Node.js</div>
      </motion.div>
    </section>
  );
}
function App() {
  return (
    <>
      <Enhancements />
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
export default App;