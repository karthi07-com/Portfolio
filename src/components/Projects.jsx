import { motion } from "framer-motion";
import {
  ShieldCheck,
  Briefcase,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import "./Projects.css";

const projects = [
  {
    name: "Day Craft – Job Matching Platform",
    badge: "Group Project",
    isGroup: true,
    icon: Briefcase,
    description:
      "A full-stack job matching platform connecting daily-wage workers with clients through skill-based job discovery.",
    features: [
      "Implemented job search and matching using filtering criteria and weighted scoring to identify relevant opportunities",
      "Developed and integrated RESTful APIs for job posting, profile management, and application workflows",
      "Implemented JWT-based authentication to manage secure user access and application workflows",
      "Tested API endpoints using Postman to validate request handling, response data, and backend functionality",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Postman",
    ],
    // Add real URLs below when available
    githubUrl: "https://github.com/karthi07-com/Daycraft",
    liveUrl: "",
  },
  {
    name: "Exam Shield – Examination Monitoring System",
    badge: "MERN Stack",
    isGroup: false,
    icon: ShieldCheck,
    description:
      "A MERN-based examination management platform with separate Admin and Student workflows.",
    features: [
      "Implemented JWT authentication, password hashing, and Role-Based Access Control (RBAC) to secure user accounts and restrict role-specific operations",
      "Developed backend APIs for exam creation, question management, examination submission, and result processing",
      "Implemented examination activity tracking to detect tab-switching and browser window-focus changes during active examinations",
      "Integrated React frontend components with Express.js APIs and MongoDB to manage examination data and workflows",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "RBAC",
    ],
    // Add real URLs below when available
    githubUrl: "https://github.com/karthi07-com/Exam-monitoring-website",
    liveUrl: "",
  },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <motion.div
        className="projects-container"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7 }}
      >
        <div className="section-heading">
          <span className="section-label">SELECTED WORK</span>
          <h2>
            Featured <span>Projects.</span>
          </h2>
          <p>
            Full-stack MERN applications featuring REST APIs, database
            integration, authentication, and Postman-tested workflows.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => {
            const Icon = project.icon;
            const hasLinks = Boolean(project.githubUrl || project.liveUrl);

            return (
              <motion.article
                key={project.name}
                className="project-card"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <div className="project-card-top">
                  <div className="project-icon" aria-hidden="true">
                    <Icon />
                  </div>

                  <span
                    className={`project-badge ${project.isGroup ? "project-badge-group" : ""
                      }`}
                  >
                    {project.badge}
                  </span>
                </div>

                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-features">
                  <span className="project-sub-label">KEY HIGHLIGHTS</span>
                  <ul>
                    {project.features.map((feature) => (
                      <li key={feature}>
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="project-card-bottom">
                  <ul
                    className="project-tech-list"
                    aria-label={`Technologies used in ${project.name}`}
                  >
                    {project.technologies.map((tech) => (
                      <li key={tech} className="project-tech-tag">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {hasLinks ? (
                    <div className="project-links">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-link"
                        >
                          <GithubIcon size={16} />
                          Source Code
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-link project-link-primary"
                        >
                          <ExternalLink size={16} />
                          Live Demo
                        </a>
                      )}
                    </div>
                  ) : (
                    <p className="project-links-pending">
                      Repository / demo links available on request
                    </p>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

export default Projects;
