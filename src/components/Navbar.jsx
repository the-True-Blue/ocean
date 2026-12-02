import { useState, useEffect } from "react";
import { motion as Motion } from "framer-motion";
import Logo1 from "../assets/Logo1.svg";
import formIcon from "../assets/formIcon.png";
import hambBtn from "../assets/hambBtn.png";
import ContactModal from "./ContactModal";

const navigationLinks = [
  { id: "game-programming", label: "Visual Scripting" },
  { id: "real-time-vfx", label: "Real-Time VFX & Materials" },
  { id: "3d-art", label: "3D Assets" },
  { id: "web-design", label: "Interactive Web Animations" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [animationsReady, setAnimationsReady] = useState(false);

  const scrollToSection = (sectionId) => {
    setIsOpen(false);
    setTimeout(() => {
      const section = document.getElementById(sectionId);
      if (section) {
        window.scrollTo({ top: section.offsetTop - 75, behavior: "smooth" });
      } else {
        console.error("Section not found:", sectionId);
      }
    }, 100);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setAnimationsReady(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const linkVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.7 } },
  };

  return (
    <>
      <nav
        aria-label="Portfolio"
        className={`fixed w-full z-50 transition-all duration-300 h-[61px] ${
          scrolled ? "bg-blue-900/90 backdrop-blur-sm lg:h-[75px]" : "lg:bg-transparent bg-white/[0.15]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-4">
          <Motion.button
            type="button"
            aria-label="Back to top"
            onClick={scrollToTop}
            className="shrink-0 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-blue"
            initial="hidden"
            animate={animationsReady ? "visible" : "hidden"}
            variants={linkVariants}
          >
            <img src={Logo1} alt="" className="w-9 h-9 lg:w-[63px] lg:h-[63px] object-contain" />
          </Motion.button>
          <Motion.div
            className="hidden lg:flex flex-1 items-center justify-evenly gap-4 font-orbitron text-xs xl:text-sm font-bold"
            initial="hidden"
            animate={animationsReady ? "visible" : "hidden"}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
            }}
          >
            {navigationLinks.map((link) => (
              <Motion.a
                key={link.id}
                href={`#${link.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection(link.id);
                }}
                className="rounded py-3 text-white hover:text-blue-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-blue"
                variants={linkVariants}
                whileHover={{ scale: 1.05 }}
              >
                {link.label}
              </Motion.a>
            ))}
          </Motion.div>
          <Motion.button
            type="button"
            aria-label="Open contact form"
            aria-haspopup="dialog"
            onClick={() => {
              setIsOpen(false);
              setIsModalOpen(true);
            }}
            className="shrink-0 rounded-full p-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-blue"
            initial="hidden"
            animate={animationsReady ? "visible" : "hidden"}
            variants={linkVariants}
            whileTap={{ scale: 0.95 }}
          >
            <img src={formIcon} alt="" className="w-6 h-6 object-contain" />
          </Motion.button>
          <button
            type="button"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="portfolio-mobile-menu"
            onClick={() => setIsOpen((open) => !open)}
            className="lg:hidden rounded p-2 focus-visible:outline-2 focus-visible:outline-light-blue"
          >
            <img src={hambBtn} alt="" className="w-6 h-6 object-contain" />
          </button>
        </div>
        {isOpen && (
          <div id="portfolio-mobile-menu" className="lg:hidden bg-blue-950/95 backdrop-blur-sm p-3">
            {navigationLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection(link.id);
                }}
                className="block rounded px-3 py-3 font-rajdhani text-lg font-semibold text-white hover:text-blue-200 focus-visible:outline-2 focus-visible:outline-light-blue"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default Navbar;
