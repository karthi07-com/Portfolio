import { useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
const SECTION_IDS = ["home", "about", "skills", "projects", "education", "contact"];

function Enhancements() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });

    useEffect(() => {
        const links = document.querySelectorAll(".nav-links a");
        const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
        if (!sections.length || !("IntersectionObserver" in window)) return undefined;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    links.forEach((link) => {
                        link.classList.toggle(
                            "is-active",
                            link.getAttribute("href") === `#${entry.target.id}`
                        );
                    });
                });
            },
            { rootMargin: "-40% 0px -55% 0px" }
        );

        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

export default Enhancements;