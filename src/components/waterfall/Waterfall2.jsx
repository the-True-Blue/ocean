import React, { useState, useEffect } from "react";
import { motion as Motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import rocket from "../../assets/waterfall2/rocket.png";
import telescope from "../../assets/waterfall2/telescope.png";
import StarryNight from "../projects/StarryNight";
import AnimatedComic from "../projects/AnimatedComic";

const Waterfall2 = ({ selectedProject: externalSelectedProject, setSelectedProject: setExternalSelectedProject }) => {
  const [activeCard, setActiveCard] = useState("rocket");
  const [activeProject, setActiveProject] = useState(externalSelectedProject || null);

  // Animation controls
  const titleControls = useAnimation();
  const cardsControls = useAnimation();

  // References to detect when elements are in viewport
  const [titleRef, titleInView] = useInView({
    triggerOnce: false,
    threshold: 0.2,
  });

  const [cardsRef, cardsInView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  // Start animations when elements enter viewport
  useEffect(() => {
    if (titleInView) {
      titleControls.start("visible");
    }
  }, [titleInView, titleControls]);

  useEffect(() => {
    if (cardsInView) {
      cardsControls.start("visible");
    }
  }, [cardsInView, cardsControls]);

  // Handle external project selection from URL hash
  useEffect(() => {
    setActiveProject(externalSelectedProject || null);
  }, [externalSelectedProject]);

  const handleCloseAnimatedComic = () => {
    setActiveProject(null);
    if (window.location.hash === "#animated-comic") {
      window.history.replaceState(null, "", "#web-design");
    }
    if (setExternalSelectedProject) {
      setExternalSelectedProject(null);
    }

    setTimeout(() => {
      const section = document.getElementById("web-design");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }, 0);
  };

  // Animation variants
  const titleVariant = {
    hidden: { opacity: 0, y: -30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: "easeOut",
      },
    },
  };

  const cardsContainerVariant = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.6,
        duration: 0.8,
      },
    },
  };

  const cardVariant = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1.5,
        ease: "easeOut",
      },
    },
  };

  const starsVariant = {
    hidden: { opacity: 0 },
    visible: {
      opacity: [0.3, 0.6, 0.3],
      transition: {
        duration: 4,
        ease: "easeInOut",
        repeat: Infinity,
      },
    },
  };

  return (
    <div className="w-full md:h-[1260px] h-[800px] relative overflow-hidden">
      {/* Stars overlay similar to GraphicDesign */}
      <Motion.div
        initial="hidden"
        animate="visible"
        variants={starsVariant}
        className="absolute inset-0 w-full h-full stars-background pointer-events-none"
        style={{ zIndex: 1 }}
      ></Motion.div>

      {/* Content */}
      <div className="relative z-10 h-full">
        {/* Web Design Projects Heading - Repositioned */}
        <Motion.h2
          ref={titleRef}
          initial="hidden"
          animate={titleControls}
          variants={titleVariant}
          className="font-orbitron md:text-[40px] text-3xl text-nowrap text-center right-1/2 translate-x-1/2 md:translate-x-0 font-bold text-white absolute top-10 md:top-[100px] md:right-[40px] z-20 [text-shadow:_8px_12px_4px_rgba(0,0,0,1)] drop-shadow-xl"
        >
          Interactive Web <br className="md:hidden" /> Animations
        </Motion.h2>

        <div className="flex flex-col items-center md:block h-full">
          {/* Cards Container  */}
          <Motion.div
            ref={cardsRef}
            initial="hidden"
            animate={cardsControls}
            variants={cardsContainerVariant}
            className="flex w-full items-center md:items-start justify-center md:justify-end md:pr-[75px] h-full md:pt-[180px]"
          >
            <div className="relative w-82 max-w-md md:w-[483px] h-[510px] md:h-[647px] px-4 md:px-0">
              {/* Telescope Card */}
              <Motion.div
                variants={cardVariant}
                custom={1}
                className={`absolute ${
                  activeCard === "telescope"
                    ? "top-25 md:-left-20"
                    : "top-25 md:-left-20"
                } w-full md:w-[483px] h-100 md:h-[647px] border-gradient-web-design rounded-2xl backdrop-blur-2xl p-6 transition-all duration-500 shadow-xl
                  ${
                    activeCard === "telescope"
                      ? "z-20"
                      : "z-10 bg-black/60 scale-[0.98] transform"
                  }
                  hover:shadow-[0_0_20px_rgba(147,197,253,0.5)] cursor-pointer`}
                onMouseEnter={() => setActiveCard("telescope")}
              >
                <div className="flex flex-col h-full justify-between">
                  <h3 className="font-inter text-2xl md:text-[40px] font-bold text-white mb-4 [text-shadow:_0px_4px_4px_rgba(255,255,255,0.5)] drop-shadow-xl">
                    StarryNight
                  </h3>

                  <p className="font-inter text-white text-sm md:text-[25px] md:leading-[50.2px] font-normal">
                    This is a visual representation of an artwork turned into an
                    interactive website. Using CSS, I animated a rotating galaxy
                    with shiny stars representing links to different parts of
                    the page.
                  </p>

                  <div className="mt-auto flex justify-end">
                    <button
                      type="button"
                      className="web-project-icon web-project-icon--telescope"
                      aria-label="Open StarryNight"
                      onFocus={() => setActiveCard("telescope")}
                      onClick={() => setActiveProject("starrynight")}
                    >
                      <img src={telescope} alt="" aria-hidden="true" className="web-project-icon__aura" />
                      <img
                        src={telescope}
                        alt=""
                        className="web-project-icon__image"
                      />
                        {[{ x: 9, y: 16 }, { x: 77, y: 9 }, { x: 91, y: 47 }, { x: 16, y: 69 }, { x: 68, y: 82 }].map((star, i) => (
                          <span
                            key={i}
                            aria-hidden="true"
                            className="web-project-icon__star"
                            style={{
                              top: `${star.y}%`,
                              left: `${star.x}%`,
                              animationDelay: `${i * -0.7}s`,
                              animationDuration: `${2.4 + i * 0.35}s`,
                            }}
                          />
                        ))}
                    </button>
                  </div>
                </div>
              </Motion.div>

              {/* Rocket Card */}
              <Motion.div
                variants={cardVariant}
                custom={0}
                className={`absolute ${
                  activeCard === "rocket" ? "top-0 left-0" : "top-0 left-0"
                } w-full md:w-[483px] h-100 md:h-[647px] border-gradient-web-design rounded-2xl backdrop-blur-2xl p-6 transition-all duration-500 shadow-xl
                  ${
                    activeCard === "rocket"
                      ? "z-20"
                      : "z-10 bg-black/60 scale-[0.98] transform"
                  }
                  hover:shadow-[0_0_20px_rgba(167,139,250,0.5)] cursor-pointer`}
                onMouseEnter={() => setActiveCard("rocket")}
              >
                <div className="flex flex-col h-full justify-between">
                  <h3 className="font-inter text-2xl md:text-[40px] font-bold text-white mb-4 [text-shadow:_0px_4px_4px_rgba(255,255,255,0.5)] drop-shadow-xl">
                    Animated Comic
                  </h3>

                  <p className="font-inter text-white text-sm md:text-[25px] md:leading-[50.2px] font-normal">
                    An interactive page where you can read a comic from the
                    Sonic The Hedgehog series in an animated style. Using the JS
                    library, I made seamless transitions and image cut-ins for
                    each panel.
                  </p>

                  <div className="mt-auto flex justify-end">
                    <button
                      type="button"
                      className="web-project-icon web-project-icon--rocket"
                      aria-label="Open Animated Comic"
                      onFocus={() => setActiveCard("rocket")}
                      onClick={() => setActiveProject("animatedcomic")}
                    >
                      <span aria-hidden="true" className="web-project-icon__exhaust" />
                      <img src={rocket} alt="" aria-hidden="true" className="web-project-icon__aura" />
                      <img
                        src={rocket}
                        alt=""
                        className="web-project-icon__image"
                      />
                    </button>
                  </div>
                </div>
              </Motion.div>
            </div>
          </Motion.div>
        </div>
      </div>

      {/* CSS for stars */}
      <style>{`
        .stars-background {
          background-image: radial-gradient(
              2px 2px at 20px 30px,
              #ffffff,
              rgba(0, 0, 0, 0)
            ),
            radial-gradient(2px 2px at 40px 70px, #ffffff, rgba(0, 0, 0, 0)),
            radial-gradient(2px 2px at 50px 160px, #ffffff, rgba(0, 0, 0, 0)),
            radial-gradient(2px 2px at 90px 40px, #ffffff, rgba(0, 0, 0, 0)),
            radial-gradient(2px 2px at 130px 80px, #ffffff, rgba(0, 0, 0, 0)),
            radial-gradient(2px 2px at 160px 120px, #ffffff, rgba(0, 0, 0, 0));
          background-repeat: repeat;
          background-size: 200px 200px;
          mix-blend-mode: screen;
        }
      `}</style>

      {/* Project Components */}
      {activeProject === "starrynight" && (
        <StarryNight onClose={() => setActiveProject(null)} />
      )}
      {activeProject === "animatedcomic" && (
        <AnimatedComic onClose={handleCloseAnimatedComic} />
      )}
    </div>
  );
};

export default Waterfall2;
