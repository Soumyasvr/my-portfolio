import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";
import { motion } from "framer-motion";
import "./App.css";

function App() {
  return (
    <div className="app">

      {/* Hero */}

      <section className="hero">

  <div className="hero-left">

    <div className="hello-badge">
      👋 Hello, I'm
    </div>

    <h1 className="hero-name">
      Soumya
      <br />
      Bommineni
    </h1>

    <h2 className="hero-role">
      Full Stack Developer
    </h2>

    <p className="hero-desc">
      Building scalable web applications using MERN Stack
      and AI-powered solutions.
    </p>

    <div className="hero-buttons">

      <a href="#projects" className="btn-primary">
        View Projects
      </a>

      <a href="/resume.pdf" download className="btn-secondary">
        Download Resume
      </a>

    </div>

    <div className="social-links">

      <a
        href="https://www.linkedin.com/in/soumyabommineni/"
        target="_blank"
      >
        <FaLinkedin />
      </a>

      <a
        href="https://github.com/soumyasvr"
        target="_blank"
      >
        <FaGithub />
      </a>

      <a href="mailto:soumya.bsvr@gmail.com">
        <FaEnvelope />
      </a>

      <a href="tel:7396235466">
        <FaPhone />
      </a>

    </div>

  </div>

  <div className="hero-right">

    <div className="image-wrapper">
      <img
        src="/soumya.jpeg"
        alt="Soumya"
        className="profile"
      />
    </div>

  </div>

</section>

      {/* About */}

      <section className="card">

        <h3>About Me</h3>

        <p>
          I am a passionate Full Stack Developer currently pursuing MCA at
          KL University with a CGPA of 9.4. I specialize in building
          modern web applications using the MERN Stack and integrating
          AI capabilities using Google's Gemini API.

          I enjoy creating responsive applications and continuously
          learning new technologies to solve real-world problems.
        </p>

      </section>

      {/* Skills */}

      <section className="card">

        <h3>Skills</h3>

        <div className="skills">

          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React.js</span>
          <span>Tailwind CSS</span>

          <span>Node.js</span>
          <span>Express.js</span>

          <span>MongoDB</span>
          <span>MySQL</span>

          <span>Python</span>

          <span>Git</span>
          <span>GitHub</span>
          <span>Postman</span>
          <span>VS Code</span>

        </div>

      </section>

      {/* Projects */}

      <section id="projects">

        <h3 className="heading">Projects</h3>

        <div className="project-grid">

          <div className="project-card">
            <h4>QuickGPT</h4>

            <p>
              AI-powered chatbot built using MERN Stack and Gemini API.
            </p>

            <a
              href="https://quick-gpt-rho.vercel.app/"
              target="_blank"
            >
              Live Demo →
            </a>
          </div>

          <div className="project-card">
            <h4>AI Resume Builder</h4>

            <p>
              Resume generation platform powered by Gemini AI.
            </p>

            <a
              href="https://ai-resume-building-azure.vercel.app/"
              target="_blank"
            >
              Live Demo →
            </a>
          </div>

        </div>

      </section>

      {/* Education */}

      <section className="card">

        <h3>Education</h3>

        <div className="edu">

          <h4>MCA</h4>
          <p>KL University</p>
          <p>CGPA : 9.4</p>

          <br />

          <h4>B.Sc</h4>
          <p>Andhra Loyola College</p>
          <p>CGPA : 8.5</p>

        </div>

      </section>

      {/* Contact */}

      <section className="card">

        <h3>Contact</h3>

        <div className="contact">

          <p>
            <FaPhone /> 7396235466
          </p>

          <p>
            <FaEnvelope /> soumya.bsvr@gmail.com
          </p>

          <p>
            <FaLinkedin />
            <a
              href="https://www.linkedin.com/in/soumyabommineni/"
              target="_blank"
            >
              LinkedIn
            </a>
          </p>

          <p>
            <FaGithub />
            <a
              href="https://github.com/soumyasvr"
              target="_blank"
            >
              GitHub
            </a>
          </p>

        </div>

      </section>

    </div>
  );
}

export default App;