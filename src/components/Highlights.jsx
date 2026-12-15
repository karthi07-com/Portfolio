import { motion } from "framer-motion";
import { Layers, Rocket, Trophy, GraduationCap } from "lucide-react";
import "./Enhancements.css";
const highlights = [
    { icon: Rocket, value: "2", label: "Full-Stack Projects" },
    { icon: Layers, value: "MERN", label: "Primary Stack" },
    { icon: Trophy, value: "SIH 2024", label: "College-Level Shortlist" },
    { icon: GraduationCap, value: "May 2027", label: "B.Tech Graduation" },
];

function Highlights() {
    return (
        <section className="highlights-section" aria-label="Quick highlights">
            <ul className="highlights-grid">
                {highlights.map(({ icon: Icon, value, label }, index) => (
                    <motion.li
                        key={label}
                        className="highlight-item"
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.45, delay: index * 0.07 }}
                    >
                        <Icon size={20} aria-hidden="true" />
                        <div>
                            <strong>{value}</strong>
                            <span>{label}</span>
                        </div>
                    </motion.li>
                ))}
            </ul>
        </section>
    );
}

export default Highlights;