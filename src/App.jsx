import { useEffect, useState } from "react";
import "./App.css";
import photo from "./assets/photo.jpeg";

const EMAIL = "krishna7priyama@gmail.com";
const GITHUB = "https://github.com/Krishnapriya777";
const LINKEDIN = "https://www.linkedin.com/in/krishnapriya-m-a-9a9586342/";

const nav = ["About", "Experience", "Projects", "Skills", "Education", "Contact"];

const stats = [
    { value: "10M+", label: "orders processed in one pipeline" },
    { value: "80%", label: "faster pipeline runtime (Airbnb)" },
    { value: "3", label: "end-to-end data projects" },
    { value: "8.3", label: "B.Tech CGPA" },
];

const skillGroups = [
    { title: "Languages", items: ["Python", "SQL", "Jinja"] },
    { title: "Cloud & Data Platforms", items: ["AWS S3", "Snowflake", "Databricks"] },
    { title: "Data Engineering", items: ["dbt", "Apache Airflow", "ETL/ELT Pipelines", "Incremental Loading"] },
    { title: "Data Modeling", items: ["Medallion Architecture", "Star Schema", "SCD Type 2", "One Big Table (OBT)", "Data Marts"] },
    { title: "Data Quality & DevOps", items: ["dbt Tests", "Source Freshness Checks", "Docker", "Git", "CI/CD"] },
    { title: "AI & Analytics", items: ["OpenAI API", "RAG", "Text-to-SQL", "LLM-based Sentiment Analysis", "Streamlit"] },
    { title: "Visualization", items: ["Power BI", "Tableau"] },
];

const projects = [
    {
        title: "Zomato AI Data Engineering Pipeline",
        summary: "Cloud pipeline with LLM-powered analytics over food delivery data.",
        flow: ["AWS S3", "Snowflake", "dbt", "OpenAI", "Streamlit"],
        points: [
            "Ingested 7 datasets from AWS S3 into Snowflake: 10M+ orders, 23M+ order items and 300K reviews.",
            "Implemented Medallion architecture in dbt with staging, dimension, incremental fact and mart models.",
            "Orchestrated daily runs with Apache Airflow.",
            "Integrated sentiment analysis, RAG-based review analytics and Text-to-SQL using OpenAI.",
        ],
    },
    {
        title: "Walmart Data Engineering Pipeline",
        summary: "Metadata-driven Medallion pipeline with history tracking.",
        flow: ["Bronze", "Silver", "Gold", "STAR + OBT"],
        points: [
            "Processed 42K+ records across 6 datasets with incremental loading.",
            "Built a STAR schema and One Big Table using metadata-driven Jinja SQL, with SCD Type 2 snapshots.",
            "Configured data quality tests and source freshness checks.",
            "Automated Databricks jobs, incremental runs and snapshots with Airflow DAGs.",
        ],
    },
    {
        title: "Airbnb Booking Data Warehouse",
        summary: "Optimized warehouse that cut runtime from 15 minutes to 3.",
        flow: ["AWS S3", "Snowflake", "dbt", "CI/CD"],
        points: [
            "Processed 50K+ bookings through a 3-layer Medallion pipeline.",
            "Reduced runtime by 80% with timestamp-based filtering and optimized transformations.",
            "Built a STAR schema with SCD Type 2 using dbt snapshots.",
            "Added 15+ data quality tests with automated CI/CD deployment.",
        ],
    },
];

export default function App() {
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) =>
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                }),
            { threshold: 0.1 }
        );
        document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <div className="portfolio">
            <nav className="nav">
                <a href="#top" className="logo">KRISHNAPRIYA M A</a>
                <div className="nav-links">
                    {nav.map((n) => (
                        <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>
                    ))}
                </div>
            </nav>

            <header className="hero" id="top">
                <img src={photo} alt="Krishnapriya M A" className="profile-img" />
                <p className="eyebrow">Technical Business Analyst</p>
                <h1>Krishnapriya M A</h1>
                <p className="tagline">
                    I turn raw data into reliable pipelines and clear insights that support
                    better business decisions.
                </p>
                <div className="actions">
                    <a href="#projects" className="btn primary">View my work</a>
                    <a href={`mailto:${EMAIL}`} className="btn">Get in touch</a>
                </div>
            </header>

            <div className="stats reveal">
                {stats.map((s) => (
                    <div className="panel" key={s.label}>
                        <strong>{s.value}</strong>
                        <span>{s.label}</span>
                    </div>
                ))}
            </div>

            <Section id="about" title="About Me">
                <p className="panel">
                    Technical Business Analyst with a B.Tech in Computer Science and hands-on
                    experience in data engineering and analytics. Passionate about turning
                    data into actionable insights. Skilled at building reliable data
                    solutions, from preparing and structuring raw data to presenting clear
                    findings.
                </p>
            </Section>

            <Section id="experience" title="Experience">
                <div className="timeline">
                    <div className="panel">
                        <h3>Technical Business Analyst</h3>
                        <p>J&J Global Sourcing LLP · July 2026 – Present</p>
                    </div>
                    <div className="panel">
                        <h3>Intern</h3>
                        <p>J&J Global Sourcing LLP · December 2025 – July 2026</p>
                    </div>
                </div>
            </Section>

            <Section id="projects" title="Projects">
                {projects.map((p) => (
                    <ProjectCard key={p.title} {...p} />
                ))}
            </Section>

            <Section id="skills" title="Skills">
                <div className="grid">
                    {skillGroups.map((g) => (
                        <div className="panel" key={g.title}>
                            <h3>{g.title}</h3>
                            <div className="chips">
                                {g.items.map((s) => <span key={s}>{s}</span>)}
                            </div>
                        </div>
                    ))}
                </div>
            </Section>

            <Section id="education" title="Education">
                <div className="timeline">
                    <div className="panel">
                        <h3>B.Tech in Computer Science and Engineering</h3>
                        <p>College of Engineering Trivandrum · 2022 – 2026 · CGPA 8.3</p>
                    </div>
                    <div className="panel">
                        <h3>Senior Secondary (Class XII)</h3>
                        <p>Palghat Lions School · 2020 – 2022 · 97%</p>
                    </div>
                    <div className="panel">
                        <h3>Secondary (Class X)</h3>
                        <p>Palghat Lions School · 2020 · 95.6%</p>
                    </div>
                </div>
            </Section>

            <Section id="leadership" title="Leadership & Activities">
                <div className="grid">
                    <div className="panel">
                        <h3>IEDC CET</h3>
                        <p>Marketing Sub-Panel Member. Helped promote IEDC Summit 2023, which attracted 10,000+ attendees.</p>
                    </div>
                    <div className="panel">
                        <h3>Helping Hands Organisation (H2O)</h3>
                        <p>Executive Member. Helped plan social initiatives, volunteering and fundraising events.</p>
                    </div>
                </div>
            </Section>

            <Section id="contact" title="Let's Connect">
                <div className="actions">
                    <a href={`mailto:${EMAIL}`} className="btn primary">Email me</a>
                    <a href={LINKEDIN} className="btn" target="_blank" rel="noreferrer">LinkedIn</a>
                    <a href={GITHUB} className="btn" target="_blank" rel="noreferrer">GitHub</a>
                </div>
            </Section>

            <footer>© {new Date().getFullYear()} Krishnapriya M A</footer>
        </div>
    );
}

function Section({ id, title, children }) {
    return (
        <section id={id} className="reveal">
            <h2>{title}</h2>
            {children}
        </section>
    );
}

function ProjectCard({ title, summary, flow, points }) {
    const [open, setOpen] = useState(false);

    return (
        <article className="panel project">
            <h3>{title}</h3>
            <p>{summary}</p>
            <div className="flow">
                {flow.map((step) => <span key={step}>{step}</span>)}
            </div>
            {open && (
                <ul>
                    {points.map((point) => <li key={point}>{point}</li>)}
                </ul>
            )}
            <button className="btn" onClick={() => setOpen(!open)} aria-expanded={open}>
                {open ? "Hide details" : "View details"}
            </button>
        </article>
    );
}