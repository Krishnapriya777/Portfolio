import { useEffect , useState } from "react";
import "./App.css";
import photo from "./assets/photo.jpeg";

export default function App() {
  useEffect(() => {
    const cards = document.querySelectorAll(".card");
    cards.forEach((card, i) => {
      card.style.animationDelay = `${i * 0.2}s`;
    });
  }, []);

  return (
    <div className="container">
      {/* HERO */}
      <header className="hero">
      <img src={photo} alt="Profile" className="profile-img" />
        <h1>Krishnapriya M A</h1>
        <p>Btech in Computer Science and Engineering</p>
        <p>College of Engineering Trivandrum</p>
      </header>

      {/* ABOUT */}
      <section>
        <h2>About Me</h2>
        <div className="card">
          Enthusiastic Computer Science student with hands-on experience in full-stack development and data analytics. Skilled in MERN stack and Python, with a focus on building scalable applications and automation solutions. Passionate about solving real-world problems and continuously learning new technologies.
        </div>
      </section>

      {/* SKILLS */}
      <section>
        <h2>Skills</h2>
        <div className="card skills">
          {["Python", "C", "SQL", "MERN", "Power BI", "Power Apps", "GitHub"].map(
            (s) => (
              <span key={s}>{s}</span>
            )
          )}
        </div>
      </section>

      {/* PROJECTS */}
      <section>
        <h2>Projects</h2>

        <ProjectCard
          title="MERN Chat Application"
          description={`Built a full-stack real-time chat application using MongoDB, Express.js, React, and Node.js.

Workflow:
1. Designed REST APIs for user authentication and messaging
2. Implemented Socket.io for real-time communication
3. Managed user sessions and message storage in MongoDB
4. Built responsive frontend using React
5. Integrated backend and frontend for seamless chat experience

Tech Stack: MERN, Socket.io`}
        />

        <ProjectCard
          title="Scholarship Portal"
          description={`Developed a dynamic scholarship portal that filters opportunities based on student profiles.

Workflow:
1. Created user input forms to capture student details
2. Designed admin panel to manage scholarship criteria
3. Integrated Firebase database for real-time data storage
4. Implemented filtering logic to match students with scholarships
5. Deployed and tested application for usability

Tech Stack: React, Firebase`}
        />

        <ProjectCard
          title="Customer Review Automation"
          description={`Automated SKU-level customer review analysis to extract meaningful insights.

Workflow:
1. Collected review data using APIs and web scraping
2. Processed and cleaned data using Python
3. Extracted ratings, review counts, and sentiment indicators
4. Generated structured outputs for business analysis
5. Automated entire pipeline for efficiency

Tech Stack: Python, APIs, Web Scraping`}
        />

        <ProjectCard
          title="Movie Recommendation System"
          description={`Built a recommendation system using similarity-based techniques.

Workflow:
1. Collected and preprocessed movie dataset
2. Applied similarity algorithms (cosine similarity)
3. Generated recommendations based on user preferences
4. Optimized performance for faster suggestions
5. Tested model accuracy and relevance

Tech Stack: Python, Pandas, Scikit-learn`}
        />
      </section>

      {/* CONTACT */}
      <section>
        <h2>Contact</h2>
        <div className="card">
          <p>📧 krishn7priyma@gmail.com</p>
          <p>📞 8714764272</p>
          <p>
            <a href="https://github.com/Krishnapriya777">GitHub</a> |{" "}
            <a href="https://linkedin.com/in/krishnapriya-m-a-9a9586342/">
              LinkedIn
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
function ProjectCard({ title, description }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="card" onClick={() => setOpen(!open)}>
      <h3>{title}</h3>
      {open && <p>{description}</p>}
    </div>
  );
}