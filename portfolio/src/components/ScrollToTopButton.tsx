import { faChevronUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { AnimatePresence, motion } from "framer-motion";
import { useState, useEffect } from "react";

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          title="Back to surface"
          initial={{ opacity: 0, scale: 0.8, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 16 }}
          whileHover={{
            scale: 1.1,
            boxShadow: "0 0 24px rgba(34,211,238,0.45)",
          }}
          whileTap={{ scale: 0.92 }}
          transition={{ duration: 0.25 }}
          className="z-50 fixed bottom-6 right-6 w-12 h-12 rounded-full cursor-pointer
            bg-blue-950/85 backdrop-blur-lg text-cyan-300 hover:text-white
            border border-cyan-400/35 hover:border-cyan-300/70
            shadow-[0_4px_20px_rgba(0,0,0,0.35)]
            flex items-center justify-center transition-colors"
        >
          <FontAwesomeIcon icon={faChevronUp} className="text-sm" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTopButton;
