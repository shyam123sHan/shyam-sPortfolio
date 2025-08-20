import React from "react";
import "./App.css";
import profileImg from "./OIP.jpeg";
import 'boxicons/css/boxicons.min.css';
import jobtrackerImg from "./jobtracker.jpg";
import underwaterImg from "./underwater.jpg";

function App() {
  return (
    <>
      {/* Header */}
      <header className="header">
        <a href="#home" className="logo">
          Shyam <span>G</span>
        </a>
        <i className="bx bx-menu" id="menu-icon"></i>
        <nav className="navbar">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contacts">Contacts</a>
        </nav>
        <a href="#contacts">
          <button className="gradient-btn">Contact me</button>
        </a>
      </header>

      {/* Home Section */}
      <section className="home" id="home">
        <div className="home-content">
          <h1>
            Hi, It's <span>Shyam</span>
          </h1>
          <h3>
            I'm a <span>Web Developing Enthusiast</span>
          </h3>
          <p>
           Motivated final-year B.Tech Electronics & Communication Engineering student with strong skills in Python, HTML, CSS, JavaScript, React, SQL, and Express.js. Experienced in applying programming knowledge and problem-solving abilities to real-world projects. Adaptable and eager to learn in dynamic environments, seeking an opportunity to contribute effectively and grow in the software development and IT industry.
          </p>

          <div className="Social">
            <a href="https://github.com/shyam123sHan" target="_blank"><i className="bx bxl-github"></i></a>
            <a
  href="https://www.linkedin.com/in/shyam-gilakamasetty-4a9ab9270/"
  target="_blank"
  rel="noopener noreferrer"
>
  <i className="bx bxl-linkedin-square"></i>
</a>
            <a href="#"><i className="bx bxl-instagram-alt"></i></a>
            <a href="#"><i className="bx bxl-twitter"></i></a>
          </div>

          <div className="btn-group">
            <a href="#" className="btn">Hire me</a>
            <a href="#contacts" className="btn">Contact</a>
          </div>
        </div>

        <div className="home-img">
          <img src={profileImg} alt="profile" />
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="about-img">
          <img src={profileImg} alt="about" />
        </div>
        <div className="about-content">
          <h2>About <span>Me</span></h2>
          <p>
            I am Shyam Gilakamasetty, a final-year B.Tech student in Electronics
            and Communication Engineering at Dadi Institute of Engineering and
            Technology, Visakhapatnam. I have a growing interest in software
            development, with practical knowledge in Python, SQL, and front-end
            technologies like HTML, CSS, and JavaScript.
            <br />
            I am passionate about building user-friendly applications, writing
            clean code, and continuously improving my technical skills. I am eager
            to contribute to real-world projects and collaborate with dynamic teams
            to solve problems and deliver value through technology.
          </p>
          <a href="#" className="btn">Read More</a>
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills" id="skills">
        <h1 className="heading">Skills</h1>
        <div className="skills-container">
          <div className="skills-box">
            <div className="skills-info">
              <i className="bx bxl-figma"></i>
              <h4>Python</h4>
              <p>Practical knowledge in Python with projects and problem-solving experience.</p>
            </div>
          </div>

          <div className="skills-box">
            <div className="skills-info">
              <i className="bx bxl-code"></i>
              <h4>Front-end Development</h4>
              <p>Skilled in HTML, CSS, JavaScript, and React.js to build responsive web apps.</p>
            </div>
          </div>

          <div className="skills-box">
            <div className="skills-info">
              <i className="bx bxl-code-curly"></i>
              <h4>Back-end Development</h4>
              <p>Basic knowledge of Node.js, Express, and databases to create functional backends.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
  <section className="projects" id="projects">
  <h2 className="heading">Projects</h2>
  <div className="projects-box">
    {[
      {
        name: "Job Tracker",
        description: "A full-stack job tracking application built with React, Node.js, Express, and SQL to manage job applications, status updates, and deadlines efficiently.",
        img: jobtrackerImg,
        link: "https://github.com/yourusername/job-tracker" // add your project link here
      },
      {
        name: "IR Underwater Communication System",
        description: "An innovative final-year project using IR signals for underwater wireless communication, integrated with a sound sensor for real-time signal detection.",
        img: underwaterImg
      }
    ].map((project, i) => (
      <div className="project-card" key={i}>
        <img src={project.img} alt={project.name} />
        <h3>{project.name}</h3>
        <p>{project.description}</p>

        {/* Show button only for Job Tracker */}
        {project.name === "Job Tracker" && (
          <button 
            className="btn review-btn" 
            onClick={() => window.open(project.link, "_blank")}
          >
            Review Project
          </button>
        )}
      </div>
    ))}
  </div>
</section>


      {/* Contact Section */}
      <section className="contact" id="contacts">
        <h2 className="heading">Contact <span>Me</span></h2>
        <form>
          <div className="input-group">
            <div className="input-box">
              <input type="text" placeholder="Fullname" />
              <input type="email" placeholder="Enter Email" />
            </div>
            <div className="input-box">
              <input type="number" placeholder="Phone number" />
              <input type="text" placeholder="Subject" />
            </div>
          </div>
          <div className="input-group-2">
            <textarea placeholder="Your message" cols="30" rows="10"></textarea>
            <input type="submit" value="Send Message" className="btn" />
          </div>
        </form>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="Social">
         <a href="https://github.com/shyam123sHan" target="_blank"><i className="bx bxl-github"></i></a>
            <a
  href="https://www.linkedin.com/in/shyam-gilakamasetty-4a9ab9270/"
  target="_blank"
  rel="noopener noreferrer"
>
  <i className="bx bxl-linkedin-square"></i>
</a>
          <a href="#"><i className="bx bxl-instagram-alt"></i></a>
          <a href="#"><i className="bx bxl-twitter"></i></a>
        </div>
        <ul className="list">
          <li><a href="#">FAQ</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contacts">Contact</a></li>
        </ul>
        <p className="copyright">@Shyam | All rights reserved</p>
      </footer>
    </>
  );
}

export default App;
