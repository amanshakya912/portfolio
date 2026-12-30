import { faBars, faX } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HashLink } from "react-router-hash-link";

const navItems = [
  "About",
  "Education",
  "Skills",
  "Experience",
  "Projects",
  "Contact",
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.6);
      if (window.scrollY < window.innerHeight * 0.5) {
        setActiveSection("");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const elements = navItems
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-blue-950/75 backdrop-blur-lg border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.25)]"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex justify-between items-center px-5 py-3.5 md:py-4">
        <button
          type="button"
          title="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`text-2xl font-cormorant py-1 font-bold transition-colors cursor-pointer ${
            scrolled
              ? "text-white hover:text-cyan-300"
              : "text-blue-950 hover:text-blue-800"
          }`}
        >
          ADTS
        </button>

        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center space-x-2 text-base lg:text-lg font-karla"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item;
            return (
              <HashLink
                to={`/#${item}`}
                smooth
                key={item}
                title={`Go to ${item}`}
                className={`px-4 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                  scrolled
                    ? isActive
                      ? "bg-cyan-400/20 text-cyan-200 border border-cyan-400/40"
                      : "text-blue-100/85 hover:text-white hover:bg-white/10 border border-transparent"
                    : "text-blue-950 hover:bg-blue-950 hover:text-white border border-transparent"
                }`}
              >
                {item}
              </HashLink>
            );
          })}
        </nav>

        <button
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          title={isOpen ? "Close menu" : "Open menu"}
          className={`md:hidden text-2xl focus:outline-none z-50 p-1 cursor-pointer transition-colors ${
            isOpen || scrolled ? "text-white" : "text-blue-950"
          }`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <FontAwesomeIcon icon={isOpen ? faX : faBars} />
        </button>
      </div>

      <motion.nav
        aria-label="Mobile navigation"
        initial={false}
        animate={{ x: isOpen ? "0%" : "100%" }}
        transition={{ type: "tween", duration: 0.35 }}
        className="md:hidden fixed top-0 left-0 w-full h-screen bg-blue-950/95 backdrop-blur-xl shadow-lg z-40 flex items-center justify-center"
      >
        <ul className="flex flex-col items-center space-y-4 p-4 text-lg text-white font-karla">
          {navItems.map((item) => {
            const isActive = activeSection === item;
            return (
              <li key={item}>
                <HashLink
                  to={`/#${item}`}
                  smooth
                  title={`Go to ${item}`}
                  onClick={() => setIsOpen(false)}
                  className={`inline-block px-6 py-2 rounded-full transition-colors cursor-pointer ${
                    isActive
                      ? "bg-cyan-400/20 text-cyan-200 border border-cyan-400/40"
                      : "hover:bg-white hover:text-blue-950"
                  }`}
                >
                  {item}
                </HashLink>
              </li>
            );
          })}
        </ul>
      </motion.nav>
    </header>
  );
};

export default Header;
