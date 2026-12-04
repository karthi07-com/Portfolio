import { motion } from "framer-motion";
import {
  Code2,
  LayoutGrid,
  Server,
  Database,
  Cpu,
  Wrench,
  Users,
} from "lucide-react";
import "./Skills.css";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code2,
    items: ["C", "Java", "JavaScript", "SQL"],
  },
  {
    title: "Web Technologies",
    icon: LayoutGrid,
    items: ["React.js", "Node.js", "Express.js", "HTML5", "CSS3"],
  },
  {
    title: "Software & Cloud",
    icon: Server,
    items: [
      "REST API Development",
      "Application Development",
      "Debugging & Error Handling",
      "JWT Authentication",
      "Role-Based Access Control",
      "AWS Fundamentals",
    ],
  },
  {
    title: "Databases",
    icon: Database,
    items: [
      "MySQL",
      "MongoDB",
      "SQL Queries",
      "Relational Database Design",
    ],
  },
  {
    title: "CS Fundamentals",
    icon: Cpu,
    items: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (OOP)",
      "DBMS",
      "Operating Systems",
      "SDLC",
      "Problem Solving",
    ],
  },
  {
    title: "Testing & Dev Tools",
    icon: Wrench,
    items: ["Postman", "Git", "GitHub", "VS Code", "npm"],
  },
];

const softSkills = [
  "Analytical Thinking",
  "Team Collaboration",
  "Technical Documentation",
  "Communication",
  "Adaptability",
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <motion.div
        className="skills-container"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7 }}
      >
        <div className="section-heading">
          <span className="section-label">TECHNICAL ARSENAL</span>
          <h2>
            Skills &amp; <span>Stack.</span>
          </h2>
          <p>
            Languages, web technologies, databases, computer science
            fundamentals, and engineering tools.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.article
                key={category.title}
                className="skill-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
              >
                <div className="skill-card-header">
                  <div className="skill-icon" aria-hidden="true">
                    <Icon />
                  </div>
                  <h3>{category.title}</h3>
                </div>

                <ul className="skill-tags" aria-label={category.title}>
                  {category.items.map((skill) => (
                    <li key={skill} className="skill-tag">
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="soft-skills-bar"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <div className="soft-skills-label">
            <Users size={16} aria-hidden="true" />
            <span>SOFT SKILLS &amp; WORK ETHIC</span>
          </div>

          <ul className="soft-skills-list" aria-label="Soft skills">
            {softSkills.map((item) => (
              <li key={item} className="soft-skill-pill">
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Skills;
