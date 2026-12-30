import { lazy, Suspense, useState, useRef } from "react";
import { faGithub, faGooglePlay } from "@fortawesome/free-brands-svg-icons";
import { faExternalLink, faEye } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion, useInView } from "framer-motion";

const ProjectScreenshotModal = lazy(() => import("./ProjectScreenshotModal"));

interface Project {
  name: string;
  description: string;
  website?: string;
  playStore?: string;
  github?: string;
  galleryId?: string;
}

const projects: Record<string, Project[]> = {
  "Personal Projects": [
    {
      name: "OPBR Companion",
      description: "A companion app for the game One Piece: Bounty Rush.",
      playStore:
        "https://play.google.com/store/apps/details?id=com.adts.opbr_companion",
    },
    {
      name: "Online Auction System (MERN)",
      description:
        "An online auction platform implementing a price prediction algorithm.",
      website: "https://online-auction-system-tjot.vercel.app/",
      github: "https://github.com/amanshakya912/online-auction-system",
    },
    {
      name: "Online Auction App (React Native)",
      description:
        "A mobile auction system built with React Native & TypeScript.",
      github: "https://github.com/amanshakya912/oas-app",
      galleryId: "oas-app",
    },
  ],
  "Professional Projects": [
    {
      name: "GKavach DWM",
      description: "Dark Web Monitoring website built using Django and Next.js.",
      website: "https://dwm.gkavach.com/",
    },
    {
      name: "GKavach DWM (Mobile)",
      description:
        "Dark Web Monitoring mobile application built using Flutter and Kotlin.",
      playStore:
        "https://play.google.com/store/apps/details?id=com.gkavach.gkavach_dwm",
    },
    {
      name: "Lion's Club",
      description: "A social club website developed using React and Laravel.",
      website: "https://ktmudaya.org/",
    },
    // { name: "Hope Fertility & Diagnostics", description: "Doctor booking and appointment website built using Next.js and Laravel.", website: "https://hopefd.com.np/" },
    {
      name: "Siddhartha Cable Car",
      description:
        "Website for Siddhartha Cable Car built in Laravel framework.",
      website: "https://siddharthacablecar.com.np/",
    },
  ],
};

const Projects = () => {
  const [activeTab, setActiveTab] = useState("Personal Projects");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const openModal = (project: Project) => {
    setSelectedProject(project);
    setIsOpen(true);
  };

  return (
    <section
      id="Projects"
      ref={ref}
      className="relative bg-blue-950 text-white py-20"
    >
      <div className="absolute inset-0 bg-blue-950/70" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl text-center font-cormorant"
        >
          Projects
        </motion.h2>

        <div className="mx-auto my-6 h-0.5 w-28 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

        <div className="flex justify-center gap-6 mb-10 font-karla">
          {Object.keys(projects).map((tab) => (
            <button
              type="button"
              key={tab}
              title={`View ${tab}`}
              onClick={() => setActiveTab(tab)}
              className={`relative px-4 py-2 text-lg transition-all cursor-pointer
                ${
                  activeTab === tab
                    ? "text-cyan-300 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-full after:bg-gradient-to-r after:from-cyan-300 after:to-blue-400"
                    : "text-blue-200 hover:text-white"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 font-karla">
          {projects[activeTab].map((proj, index) => (
            <motion.div
              key={`${activeTab}-${index}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative rounded-2xl p-px
                bg-gradient-to-br from-blue-400/30 via-cyan-300/10 to-transparent"
            >
              <div
                className="relative h-full rounded-2xl bg-blue-950/85
                backdrop-blur-lg border border-blue-800/50
                p-6 flex flex-col text-center"
              >
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition
                  bg-gradient-to-tr from-cyan-400/10 via-transparent to-transparent pointer-events-none"
                />

                <h4 className="text-xl font-semibold text-blue-100 mb-2 relative z-10">
                  {proj.name}
                </h4>
                <p className="text-sm text-blue-200/80 mb-6 leading-relaxed relative z-10">
                  {proj.description}
                </p>

                {/* Action links */}
                <div className="flex flex-wrap justify-center items-center gap-4 mt-auto text-sm relative z-10">
                  {proj.playStore && (
                    <a
                      href={proj.playStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${proj.name} on Google Play`}
                      title={`View ${proj.name} on Google Play`}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 text-cyan-200 hover:text-white transition cursor-pointer"
                    >
                      <FontAwesomeIcon icon={faGooglePlay} />
                      <span>Play Store</span>
                    </a>
                  )}
                  {proj.website && (
                    <a
                      href={proj.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${proj.name} live site`}
                      title={`Open ${proj.name} live site`}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-cyan-400/20 border border-white/10 hover:border-cyan-400/35 text-blue-100 hover:text-cyan-200 transition cursor-pointer"
                    >
                      <FontAwesomeIcon icon={faExternalLink} />
                      <span>Live Site</span>
                    </a>
                  )}
                  {proj.github && (
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${proj.name} source on GitHub`}
                      title={`View ${proj.name} on GitHub`}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/15 border border-white/10 text-blue-100 hover:text-white transition cursor-pointer"
                    >
                      <FontAwesomeIcon icon={faGithub} />
                      <span>GitHub</span>
                    </a>
                  )}
                  {proj.galleryId && (
                    <button
                      type="button"
                      onClick={() => openModal(proj)}
                      aria-label={`Preview ${proj.name} screenshots`}
                      title={`Preview ${proj.name} screenshots`}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-blue-400/20 border border-white/10 hover:border-blue-300/40 text-blue-100 hover:text-cyan-200 transition cursor-pointer"
                    >
                      <FontAwesomeIcon icon={faEye} />
                      <span>Screenshots</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {isOpen && selectedProject?.galleryId && (
        <Suspense fallback={null}>
          <ProjectScreenshotModal
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            projectName={selectedProject.name}
            galleryId={selectedProject.galleryId}
          />
        </Suspense>
      )}
    </section>
  );
};

export default Projects;