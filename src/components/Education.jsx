
import { motion } from "framer-motion";
import {
  GraduationCap,
  School,
  Calendar,
  Award,
  MapPin,
  BookOpen,
  BadgeCheck,
  Trophy,
  CheckCircle2,
} from "lucide-react";

import "./Education.css";

const coreAreas = [
  "Data Structures & Algorithms",
  "Object-Oriented Programming (OOP)",
  "DBMS & Relational Design",
  "Operating Systems Fundamentals",
  "Software Development Life Cycle (SDLC)",
];

const schoolEducation = [
  {
    level: "HIGHER SECONDARY (CLASS XII)",
    title: "Higher Secondary Certificate (HSC)",
    institution: "Sundaravel Matriculation Higher Secondary School",
    location: "Sivakasi, Tamil Nadu, India",
    date: "May 2023",
    score: "Percentage: 82%",
  },
];

const achievements = [
  {
    type: "CERTIFICATION",
    icon: BadgeCheck,
    title: "Full Stack Developer Certification – Java & Web Technologies",
    issuer: "NOVITECH",
    date: "Aug – Sep 2025",
    points: [
      "Completed structured training in Java, Object-Oriented Programming, frontend fundamentals, and database-driven application development.",
      "Gained practical exposure to Git and GitHub for source-code management and version control.",
    ],
  },
  {
    type: "ACHIEVEMENT",
    icon: Trophy,
    title: "Smart India Hackathon (SIH) 2024 – Shortlisted at College Level",
    issuer: "Sri Shakthi Institute of Engineering and Technology",
    date: "September 2024",
    points: [
      "Recognized among the top teams for an innovative problem-solving approach and technical solution.",
    ],
  },
];

function Education() {
  return (
    <section className="education-section" id="education">
      <motion.div
        className="education-container"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.7 }}
      >
        <div className="section-heading">
          <span className="section-label">ACADEMIC BACKGROUND</span>

          <h2>
            Education &amp; <span>Credentials</span>
          </h2>

          <p>
            Academic qualifications, certifications, and hackathon recognition.
          </p>
        </div>

        {/* Undergraduate Education */}
        <motion.article
          className="education-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
        >
          <div className="education-header">
            <div className="education-title-group">
              <div className="education-icon" aria-hidden="true">
                <GraduationCap />
              </div>

              <div>
                <span className="education-degree-label">
                  UNDERGRADUATE
                </span>

                <h3>
                  Bachelor of Technology (B.Tech), Information Technology
                </h3>

                <p className="education-college">
                  Sri Shakthi Institute of Engineering and Technology
                </p>
              </div>
            </div>

            <div className="education-metrics">
              <div className="education-metric">
                <Calendar size={15} aria-hidden="true" />
                <span>May 2027</span>
              </div>

              <div className="education-metric education-metric-accent">
                <Award size={15} aria-hidden="true" />
                <span>CGPA: 7.63</span>
              </div>
            </div>
          </div>

          <div className="education-meta-row">
            <div className="education-location">
              <MapPin size={15} aria-hidden="true" />
              <span>Coimbatore, Tamil Nadu, India</span>
            </div>
          </div>

          <div className="education-coursework">
            <div className="coursework-heading">
              <BookOpen size={15} aria-hidden="true" />
              <span>CORE FOCUS AREAS</span>
            </div>

            <ul
              className="coursework-list"
              aria-label="Core coursework areas"
            >
              {coreAreas.map((area) => (
                <li key={area} className="coursework-tag">
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </motion.article>

        {/* Higher Secondary Education */}
        <div className="school-grid">
          {schoolEducation.map((item, index) => (
            <motion.article
              key={item.title}
              className="school-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div className="education-header">
                <div className="education-title-group">
                  <div className="school-icon" aria-hidden="true">
                    <School />
                  </div>

                  <div>
                    <span className="education-degree-label">
                      {item.level}
                    </span>

                    <h3>{item.title}</h3>

                    <p className="school-institution">
                      {item.institution}
                    </p>
                  </div>
                </div>

                <div className="education-metrics">
                  <div className="education-metric">
                    <Calendar size={15} aria-hidden="true" />
                    <span>{item.date}</span>
                  </div>

                  <div className="education-metric education-metric-accent">
                    <Award size={15} aria-hidden="true" />
                    <span>{item.score}</span>
                  </div>
                </div>
              </div>

              <div className="education-meta-row">
                <div className="education-location">
                  <MapPin size={15} aria-hidden="true" />
                  <span>{item.location}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Certifications and Achievements */}
        <div className="credentials-block">
          <h3 className="credentials-heading">
            Certifications &amp; <span>Achievements</span>
          </h3>

          <div className="credentials-grid">
            {achievements.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  className="credential-card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                >
                  <div className="credential-top">
                    <div className="education-icon" aria-hidden="true">
                      <Icon />
                    </div>

                    <div className="credential-meta-top">
                      <span className="education-degree-label">
                        {item.type}
                      </span>

                      <span className="credential-date">
                        {item.date}
                      </span>
                    </div>
                  </div>

                  <h4>{item.title}</h4>

                  <p className="credential-issuer">
                    {item.issuer}
                  </p>

                  <ul className="credential-points">
                    {item.points.map((point) => (
                      <li key={point}>
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Education;
