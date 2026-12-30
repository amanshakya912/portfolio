import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faJs,
  faPhp,
  faPython,
  faReact,
  faNodeJs,
  faHtml5,
  faCss3Alt,
  faGitAlt,
  faDartLang,
  faFlutter,
  faDocker,
  faLaravel,
  faShopify,
} from "@fortawesome/free-brands-svg-icons";
import {
  faDatabase,
  faShieldHalved,
  faPaperPlane,
  faAtom,
  faStore,
} from "@fortawesome/free-solid-svg-icons";

type Skill = {
  name: string;
  renderIcon: () => ReactNode;
};

const SvgBadge = ({ label, viewBox = "0 0 24 24", children }: { label: string; viewBox?: string; children: ReactNode }) => (
  <svg
    viewBox={viewBox}
    fill="currentColor"
    aria-hidden="true"
    role="img"
    aria-label={label}
    className="w-10 h-10"
  >
    {children}
  </svg>
);

const TypeScriptIcon = () => (
  <SvgBadge label="TypeScript">
    <rect x="2" y="2" width="20" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <text x="12" y="16.5" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="sans-serif">
      TS
    </text>
  </SvgBadge>
);

const KotlinIcon = () => (
  <SvgBadge label="Kotlin">
    <path d="M2 2h20L12 12l10 10H2V2z" />
  </SvgBadge>
);

const NextJsIcon = () => (
  <SvgBadge label="Next.js">
    <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <path d="M8.5 16V8.5l7.8 9.2M15.5 8.5V13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </SvgBadge>
);

const TailwindIcon = () => (
  <SvgBadge label="Tailwind CSS">
    <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z" />
  </SvgBadge>
);

const DjangoIcon = () => (
  <SvgBadge label="Django">
    <rect x="2" y="2" width="20" height="20" rx="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <text x="12" y="16" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="serif">
      dj
    </text>
  </SvgBadge>
);

const ExpressIcon = () => (
  <SvgBadge label="Express.js">
    <rect x="2" y="4" width="20" height="16" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <text x="12" y="15.2" textAnchor="middle" fontSize="9.5" fontWeight="600" fontFamily="sans-serif">
      ex
    </text>
  </SvgBadge>
);

const skills: Record<string, Skill[]> = {
  "Programming Languages": [
    { name: "JavaScript", renderIcon: () => <FontAwesomeIcon icon={faJs} /> },
    { name: "TypeScript", renderIcon: () => <TypeScriptIcon /> },
    { name: "Python", renderIcon: () => <FontAwesomeIcon icon={faPython} /> },
    { name: "PHP", renderIcon: () => <FontAwesomeIcon icon={faPhp} /> },
    { name: "Dart", renderIcon: () => <FontAwesomeIcon icon={faDartLang} /> },
    { name: "Kotlin", renderIcon: () => <KotlinIcon /> },
  ],
  "Frontend Development": [
    { name: "React", renderIcon: () => <FontAwesomeIcon icon={faReact} /> },
    { name: "Next.js", renderIcon: () => <NextJsIcon /> },
    { name: "Tailwind CSS", renderIcon: () => <TailwindIcon /> },
    { name: "HTML", renderIcon: () => <FontAwesomeIcon icon={faHtml5} /> },
    { name: "CSS", renderIcon: () => <FontAwesomeIcon icon={faCss3Alt} /> },
  ],
  "Backend & API Development": [
    { name: "Django", renderIcon: () => <DjangoIcon /> },
    { name: "Node.js", renderIcon: () => <FontAwesomeIcon icon={faNodeJs} /> },
    { name: "Express.js", renderIcon: () => <ExpressIcon /> },
    { name: "Laravel", renderIcon: () => <FontAwesomeIcon icon={faLaravel} /> },
    { name: "MongoDB", renderIcon: () => <FontAwesomeIcon icon={faDatabase} /> },
  ],
  "Mobile Application Development": [
    { name: "Flutter", renderIcon: () => <FontAwesomeIcon icon={faFlutter} /> },
    { name: "Kotlin", renderIcon: () => <KotlinIcon /> },
    { name: "React Native", renderIcon: () => <FontAwesomeIcon icon={faReact} /> },
  ],
  "Tools & Platforms": [
    { name: "Git", renderIcon: () => <FontAwesomeIcon icon={faGitAlt} /> },
    { name: "Docker", renderIcon: () => <FontAwesomeIcon icon={faDocker} /> },
    { name: "SIEM", renderIcon: () => <FontAwesomeIcon icon={faShieldHalved} /> },
    { name: "Shopify", renderIcon: () => <FontAwesomeIcon icon={faShopify} /> },
    { name: "Postman", renderIcon: () => <FontAwesomeIcon icon={faPaperPlane} /> },
    { name: "Electron", renderIcon: () => <FontAwesomeIcon icon={faAtom} /> },
    { name: "Vendure", renderIcon: () => <FontAwesomeIcon icon={faStore} /> },
  ],
};

const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<keyof typeof skills>(
    "Programming Languages"
  );
  const drift = {
    animate: { y: [0, -4, 0] },
    transition: { duration: 6, repeat: Infinity, ease: "easeInOut" },
  };

  return (
    <section id="Skills" className="py-16 bg-blue-950 relative overflow-hidden">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 font-karla z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl text-center text-white mb-12 font-cormorant"
        >
          Skills
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {Object.keys(skills).map((category) => {
            const active = activeCategory === category;
            return (
              <motion.button
                type="button"
                key={category}
                title={`Show ${category}`}
                onClick={() => setActiveCategory(category as keyof typeof skills)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2 rounded-full text-sm sm:text-base font-medium
                  backdrop-blur-md border transition-all duration-300 cursor-pointer
                  ${
                    active
                      ? "bg-cyan-500/20 border-cyan-400 text-white shadow-[0_0_15px_rgba(34,211,238,0.7)]"
                      : "bg-white/10 border-white/20 text-cyan-100 hover:bg-cyan-400/20"
                  }`}
              >
                {category}
              </motion.button>
            );
          })}
        </div>

        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
        >
          {skills[activeCategory].map((skill, index) => (
            <motion.div
              key={skill.name}
              {...drift}
              transition={{ ...drift.transition, delay: index * 0.2 }}
              whileHover={{ y: -8 }}
              className="relative group cursor-pointer
                bg-white/10 backdrop-blur-lg
                border border-white/20
                rounded-2xl p-5
                flex flex-col items-center justify-center
                shadow-lg"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />
              <div className="relative z-10 text-4xl text-cyan-300 mb-3 h-10 flex items-center justify-center">
                {skill.renderIcon()}
              </div>
              <p className="relative z-10 text-base sm:text-lg text-white text-center">
                {skill.name}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;