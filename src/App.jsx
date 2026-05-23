import { useEffect, useState } from "react";
import "./App.css";
import photo from "./assets/photo.jpeg";

export default function App() {
    useEffect(() => {
        const cards = document.querySelectorAll(".card");
        cards.forEach((card, i) => {
            card.style.animationDelay = `${i * 0.15}s`;
        });
    }, []);

    return (
        <div className="container">
            {/* HERO */}
            <header className="hero">
                <img src={photo} alt="Profile" className="profile-img" />
                <h1>Krishnapriya M A</h1>
                <p>B.Tech in Computer Science and Engineering</p>
                <p>College of Engineering Trivandrum</p>
            </header>

            {/* ABOUT */}
            <section>
                <h2>About Me</h2>
                <div className="card">
                    Enthusiastic Computer Science graduate with a strong foundation in
                    full-stack development, AI-driven applications, automation, and data
                    analytics. Hands-on experience in building intelligent systems,
                    scalable web applications, and workflow automation solutions with
                    exposure to GenAI, computer vision, and blockchain concepts.
                    Passionate about solving real-world problems through technology and
                    continuously learning emerging technologies.
                </div>
            </section>

            {/* SKILLS */}
            <section>
                <h2>Skills</h2>
                <div className="card skills">
                    {[
                        "Python",
                        "JavaScript",
                        "C",
                        "SQL",
                        "React.js",
                        "Node.js",
                        "MongoDB",
                        "Express.js",
                        "Power BI",
                        "Firebase",
                        "REST APIs",
                        "Web Scraping",
                        "Python Automation", 
                        "Scikit-learn",
                        "Pandas",
                        "NumPy",
                        "GenAI",
                        "Blockchain",
                        "GitHub",
                    ].map((s) => (
                        <span key={s}>{s}</span>
                    ))}
                </div>
            </section>

            {/* PROJECTS */}
            <section>
                <h2>Projects</h2>

                <ProjectCard
                    title="MERN Chat Application"
                    description={`Built a full-stack real-time chat application using MongoDB, Express.js, React.js and Node.js with Socket.io for live messaging and authentication.

Workflow:
1. Designed REST APIs for authentication and messaging
2. Implemented Socket.io for real-time communication
3. Managed user sessions and MongoDB storage
4. Built responsive frontend using React.js
5. Integrated frontend and backend for seamless chat experience

Tech Stack: MongoDB,React,Express, Node.js, Socket.io`}
                />

                <ProjectCard
                    title="Centralised Scholarship Portal"
                    description={`Developed a dynamic scholarship portal that filters opportunities based on student profiles.

Workflow:
1. Built profile-based scholarship filtering system
2. Designed admin-controlled scholarship management
3. Integrated Firebase for real-time database operations
4. Implemented eligibility matching algorithms
5. Tested and deployed the application

Tech Stack: React.js, Firebase,Javascript`}
                />

                <ProjectCard
                    title="Wickes Customer Review Web Scraping and Automation"
                    description={`Developed a Python automation pipeline for extracting and analyzing SKU-level customer review data.

Workflow:
1. Scraped review data using Selenium and API-based extraction
2. Processed and cleaned unstructured datasets using Pandas
3. Extracted ratings, review counts, and sentiment indicators
4. Automated filtering and reporting workflows
5. Generated structured outputs for business analysis

Tech Stack: Python, Selenium, APIs, Pandas, Web Scraping`}
                />

                <ProjectCard
                    title="AI-Based Tile Image Comparison and Retrieval System"
                    description={`Developed an AI-powered digital tile library for intelligent image comparison and similarity-based retrieval.

Workflow:
1. Processed and organized tile image datasets
2. Extracted deep visual embeddings using DINO (Vision Transformer model)
3. Applied cosine similarity on embedding vectors for similarity matching
4. Built intelligent retrieval pipelines for pattern and texture comparison
5. Optimized similarity search for scalable and faster retrieval

Tech Stack: Python, DINO, Computer Vision, Image Embeddings, Scikit-learn`}
                />

                <ProjectCard
                    title="AI-Powered Blockchain Content Ownership Verification System"
                    description={`Built an intelligent digital ownership verification platform integrating AI similarity analysis and blockchain-ready verification workflows.

Workflow:
1. Generated SHA-based hashes for uploaded digital content
2. Applied AI similarity analysis for plagiarism detection
3. Implemented secure email-based authentication workflows
4. Designed blockchain-ready timestamp verification logic
5. Developed secure ownership validation and retrieval workflows

Tech Stack: Python, AI Similarity Analysis, SHA Hashing, Blockchain Concepts`}
                />
            </section>

            {/* CONTACT */}
            <section>
                <h2>Contact</h2>
                <div className="card">
                    <p>📧 krishna7priyama@gmail.com</p>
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