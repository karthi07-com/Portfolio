
import { motion } from "framer-motion";
import { GraduationCap, MapPin, Code2 } from "lucide-react";
import "./About.css";

function About() {
    return (
        <section className="about-section" id="about">
            <motion.div
                className="about-container"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
            >
                <div className="section-heading">
                    <span className="section-label">GET TO KNOW ME</span>
                    <h2>About <span>Me.</span></h2>
                    <p>A little about my journey and what I enjoy building.</p>
                </div>

                <div className="about-grid">
                    <div className="about-description">
                        <h3>Engineering reliable software solutions.</h3>

                        <p>
                            I&apos;m Kaarthikeyan B, a final-year B.Tech Information
                            Technology student with a strong foundation in C,
                            Java, Data Structures and Algorithms, Object-Oriented
                            Programming, and software engineering fundamentals.
                        </p>

                        <p>
                            I have hands-on experience developing web
                            applications, implementing REST APIs with Node.js
                            and Express.js, integrating relational (MySQL) and
                            NoSQL (MongoDB) databases, and debugging application
                            issues.
                        </p>

                        <p>
                            Familiar with Git-based version control and API
                            testing using Postman, I enjoy solving technical
                            problems, adapting quickly, and collaborating with
                            engineering teams to build dependable software.
                        </p>
                    </div>

                    <div className="about-details">
                        <div className="detail-card">
                            <div className="detail-icon">
                                <GraduationCap />
                            </div>
                            <div>
                                <span>EDUCATION</span>
                                <h4>B.Tech Information Technology</h4>
                                <p>Sri Shakthi Institute of Engineering and Technology · May 2027</p>
                            </div>
                        </div>

                        <div className="detail-card">
                            <div className="detail-icon">
                                <MapPin />
                            </div>
                            <div>
                                <span>LOCATION</span>
                                <h4>Coimbatore, Tamil Nadu</h4>
                                <p>India</p>
                            </div>
                        </div>

                        <div className="detail-card">
                            <div className="detail-icon">
                                <Code2 />
                            </div>
                            <div>
                                <span>FOCUS</span>
                                <h4>Software Developer , Software Engineering &amp; Full Stack</h4>
                                <p>Java · C · React.js · Node.js · MySQL · MongoDB</p>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}

export default About;
