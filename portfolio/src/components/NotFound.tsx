import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { HashLink } from "react-router-hash-link";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faCompass,
  faHouse,
  faAnchor,
} from "@fortawesome/free-solid-svg-icons";

const quickLinks = [
  "About",
  "Education",
  "Skills",
  "Experience",
  "Projects",
  "Contact",
];

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "404 — Lost in the Deep | Aman Shakya";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-blue-950 text-white font-karla overflow-hidden flex flex-col selection:bg-cyan-500 selection:text-blue-950">
      {/* Deep-ocean ambient background layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/40 via-blue-950/90 to-[#020b1c] pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 50% 42%, rgba(34, 211, 238, 0.12) 0%, rgba(14, 116, 144, 0.04) 45%, transparent 75%)",
        }}
      />

      {/* Ambient drifting light orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[
          { size: 220, left: "10%", top: "18%", delay: 0 },
          { size: 280, left: "72%", top: "24%", delay: 1.2 },
          { size: 180, left: "22%", top: "70%", delay: 2.4 },
          { size: 240, left: "76%", top: "68%", delay: 0.8 },
        ].map((orb, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: orb.size,
              height: orb.size,
              left: orb.left,
              top: orb.top,
              background:
                "radial-gradient(circle, rgba(56, 189, 248, 0.1) 0%, transparent 70%)",
              filter: "blur(36px)",
            }}
            animate={{
              x: [0, 24, -18, 0],
              y: [0, -20, 14, 0],
              opacity: [0.45, 0.85, 0.45],
            }}
            transition={{
              duration: 9 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: orb.delay,
            }}
          />
        ))}
      </div>

      {/* Top Navigation Bar */}
      <nav className="relative z-20 border-b border-blue-900/60 bg-blue-950/60 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            to="/"
            title="Back to Portfolio"
            className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-medium transition group"
          >
            <FontAwesomeIcon
              icon={faArrowLeft}
              className="transition-transform group-hover:-translate-x-1"
            />
            <span>Back to Portfolio</span>
          </Link>
          <Link
            to="/"
            title="Home"
            className="text-xl font-bold font-cormorant text-blue-100 hover:text-cyan-300 transition"
          >
            ADTS
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-6 py-14">
        <div className="max-w-2xl w-full text-center flex flex-col items-center">
          {/* Depth status pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-medium tracking-widest uppercase bg-cyan-400/10 text-cyan-300 border border-cyan-400/25 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>Depth 4040m &bull; Uncharted Waters</span>
          </motion.div>

          {/* Porthole compass emblem */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 120 }}
            className="relative mb-6"
          >
            {/* Expanding sonar rings */}
            {[0, 1].map((ring) => (
              <motion.div
                key={ring}
                className="absolute inset-0 rounded-full border border-cyan-400/30 pointer-events-none"
                initial={{ scale: 1, opacity: 0.5 }}
                animate={{ scale: 1.75, opacity: 0 }}
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  delay: ring * 1.7,
                  ease: "easeOut",
                }}
              />
            ))}

            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="porthole w-28 h-28 md:w-32 md:h-32 bg-gradient-to-br from-blue-900/90 to-blue-950/95 flex items-center justify-center"
            >
              <motion.div
                animate={{ rotate: [0, 22, -18, 12, 0] }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="text-cyan-300 text-4xl md:text-5xl drop-shadow-[0_0_16px_rgba(34,211,238,0.55)]"
              >
                <FontAwesomeIcon icon={faCompass} />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* 404 Display Number */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-7xl sm:text-8xl md:text-9xl font-cormorant font-bold text-shimmer leading-none select-none"
          >
            404
          </motion.h1>

          {/* Gradient divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mx-auto my-5 h-0.5 w-28 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
          />

          {/* Frosted glass message card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="relative w-full rounded-2xl p-px bg-gradient-to-br from-blue-400/30 via-cyan-300/10 to-transparent"
          >
            <div className="relative rounded-2xl bg-blue-950/80 backdrop-blur-xl border border-blue-800/50 px-6 py-8 md:px-10 md:py-9">
              <h2 className="text-2xl md:text-3xl font-cormorant font-semibold text-white mb-3">
                You&apos;ve Drifted Off Course
              </h2>
              <p className="text-blue-200/80 text-sm md:text-base leading-relaxed max-w-md mx-auto">
                The page you&apos;re looking for couldn&apos;t be found in these
                waters. It may have been moved, renamed, or never existed.
              </p>

              {location.pathname && (
                <div className="mt-4 inline-flex items-center gap-2 max-w-full px-3.5 py-1.5 rounded-lg bg-blue-900/50 border border-blue-800/60 text-xs text-cyan-200/80 font-mono">
                  <FontAwesomeIcon
                    icon={faAnchor}
                    className="text-cyan-400/70 shrink-0"
                  />
                  <span className="truncate">{location.pathname}</span>
                </div>
              )}

              {/* Action buttons */}
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <motion.div
                  whileHover={{
                    scale: 1.04,
                    boxShadow:
                      "0 0 32px rgba(34,211,238,0.28), 0 8px 24px rgba(0,0,0,0.25)",
                  }}
                  whileTap={{ scale: 0.97 }}
                  className="rounded-full"
                >
                  <Link
                    to="/"
                    title="Return to homepage"
                    className="inline-flex items-center gap-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold px-7 py-3 rounded-full border border-cyan-300/30 transition-all duration-300 relative overflow-hidden group"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                    <FontAwesomeIcon icon={faHouse} className="relative z-10 text-sm" />
                    <span className="relative z-10">Return to Surface</span>
                  </Link>
                </motion.div>

                <motion.button
                  type="button"
                  onClick={() => navigate(-1)}
                  title="Go to previous page"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 hover:border-cyan-400/40 text-blue-100 hover:text-white transition-all duration-300 cursor-pointer"
                >
                  <FontAwesomeIcon icon={faArrowLeft} className="text-sm" />
                  <span>Go Back</span>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Quick section navigation */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-2"
          >
            <span className="text-xs uppercase tracking-widest text-blue-300/50 mr-1">
              Explore:
            </span>
            {quickLinks.map((section) => (
              <HashLink
                key={section}
                to={`/#${section}`}
                smooth
                title={`Go to ${section}`}
                className="px-3.5 py-1 text-xs md:text-sm rounded-full bg-white/[0.04] hover:bg-cyan-400/15 border border-white/[0.08] hover:border-cyan-400/35 text-blue-200/80 hover:text-cyan-200 transition-all duration-200"
              >
                {section}
              </HashLink>
            ))}
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default NotFound;
