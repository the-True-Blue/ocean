import { useState, useEffect, useCallback, useRef } from "react";
import React from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import heroImage from "../../assets/hero/hero.png";
import ExploreBtn from "../ExploreBtn";
import AboutModal from "./AboutModal";
import VideoModal from "./VideoModal";
import DemoReelModal from "./DemoReelModal";
import FeaturedEvent from "../FeaturedEvent";

const Hero = ({ onViewerOpenChange }) => {
  // Separate states for each modal
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isDemoReelOpen, setIsDemoReelOpen] = useState(false);
  const [isFeaturedEventOpen, setIsFeaturedEventOpen] = useState(false);
  const eventReturnUrl = useRef(null);
  const demoReelReturnUrl = useRef(null);
  const videoSrc = "https://www.youtube.com/embed/your-video-id";
  const isViewerOpen = isAboutModalOpen || isVideoModalOpen || isDemoReelOpen || isFeaturedEventOpen;

  useEffect(() => {
    onViewerOpenChange(isViewerOpen);
    if (!isViewerOpen) return;
    const pageRoot = document.getElementById("root");
    const animations = pageRoot
      ? pageRoot.getAnimations({ subtree: true }).filter((animation) => animation.playState === "running")
      : [];
    animations.forEach((animation) => animation.pause());
    return () => {
      onViewerOpenChange(false);
      animations.forEach((animation) => {
        if (animation.playState === "paused") animation.play();
      });
    };
  }, [isViewerOpen, onViewerOpenChange]);

  // Animation controls
  const titleControls = useAnimation();
  const buttonControls = useAnimation();

  // References to detect when elements are in viewport
  const [titleRef, titleInView] = useInView({
    triggerOnce: false,
    threshold: 0.2,
  });

  const [buttonRef, buttonInView] = useInView({
    triggerOnce: false,
    threshold: 0.2,
  });

  // Start animations when elements enter viewport
  useEffect(() => {
    if (titleInView) {
      titleControls.start("visible");
    }
  }, [titleInView, titleControls]);

  useEffect(() => {
    if (buttonInView) {
      buttonControls.start("visible");
    }
  }, [buttonInView, buttonControls]);

  // Animation variants
  const titleVariant = {
    hidden: { opacity: 0, y: -50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.8,
        ease: "easeOut",
      },
    },
  };

  const buttonVariant = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1.2,
        delay: 0.3,
        ease: "easeOut",
      },
    },
  };

  // Background stars animation
  const starsVariant = {
    hidden: { opacity: 0 },
    visible: {
      opacity: [0.2, 0.4, 0.2],
      transition: {
        duration: 4,
        ease: "easeInOut",
        repeat: Infinity,
      },
    },
  };

  // Keep the About viewer synchronized with direct links and browser history.
  useEffect(() => {
    const handleAboutNavigation = (event) => {
      const hash = window.location.hash;
      if (hash === "#demo-reel" && event?.oldURL) {
        const previousUrl = new URL(event.oldURL);
        demoReelReturnUrl.current = previousUrl.pathname + previousUrl.search + previousUrl.hash;
      }
      setIsAboutModalOpen(hash === "#about" || hash === "#demo-reel");
      setIsDemoReelOpen(hash === "#demo-reel");
      setIsFeaturedEventOpen(hash === "#eforeveryone");
      setIsVideoModalOpen(false);
    };

    handleAboutNavigation();
    window.addEventListener("hashchange", handleAboutNavigation);
    window.addEventListener("popstate", handleAboutNavigation);
    return () => {
      window.removeEventListener("hashchange", handleAboutNavigation);
      window.removeEventListener("popstate", handleAboutNavigation);
    };
  }, []);

  // Functions to handle About modal
  const openAboutModal = () => {
    setIsAboutModalOpen(true);
    setIsVideoModalOpen(false);
    setIsDemoReelOpen(false);
    setIsFeaturedEventOpen(false);
    window.history.replaceState(null, "", "#about");
  };

  const closeAboutModal = useCallback(() => {
    setIsAboutModalOpen(false);
    window.history.replaceState(null, "", window.location.pathname);
  }, []);

  // Functions to handle Video modal
  const openVideoModal = () => {
    setIsVideoModalOpen(true);
  };

  const closeVideoModal = useCallback(() => {
    setIsVideoModalOpen(false);
  }, []);

  const openDemoReel = (event) => {
    event.preventDefault();
    demoReelReturnUrl.current = window.location.pathname + window.location.search + window.location.hash;
    setIsDemoReelOpen(true);
    window.history.pushState(null, "", "#demo-reel");
  };

  const closeDemoReel = useCallback(() => {
    setIsDemoReelOpen(false);
    const returnUrl = demoReelReturnUrl.current || "#about";
    setIsAboutModalOpen(new URL(returnUrl, window.location.href).hash === "#about");
    window.history.replaceState(null, "", returnUrl);
    demoReelReturnUrl.current = null;
  }, []);

  const openFeaturedEvent = (event) => {
    event.preventDefault();
    eventReturnUrl.current = window.location.pathname + window.location.search + window.location.hash;
    window.history.pushState(null, "", "#eforeveryone");
    setIsAboutModalOpen(false);
    setIsVideoModalOpen(false);
    setIsDemoReelOpen(false);
    setIsFeaturedEventOpen(true);
  };

  const closeFeaturedEvent = useCallback(() => {
    setIsFeaturedEventOpen(false);
    window.history.replaceState(null, "", eventReturnUrl.current || window.location.pathname + window.location.search);
  }, []);

  return (
    <div className="h-[1285px] relative w-full">
      {/* Desktop Image */}
      <div
        className="absolute inset-0 h-full bg-center bg-no-repeat bg-cover xl:!bg-[length:100%_100%]"
        style={{ backgroundImage: `url(${heroImage})` }}
      ></div>

      {/* Stars overlay similar to GraphicDesign */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={starsVariant}
        className="absolute inset-0 w-full h-full stars-background pointer-events-none"
        style={{ zIndex: 1 }}
      ></motion.div>

      {/* Top Content */}
      <div className="relative z-10 flex flex-col items-center gap-[19px] text-white">
        <motion.h1
          ref={titleRef}
          initial="hidden"
          animate={titleControls}
          variants={titleVariant}
          className="text-[36px] md:text-[55px] font-spartan font-semibold tracking-[0.42em] indent-[0.42em] mb-0 mt-[257px] md:mt-[230px]"
          style={{
            background:
              "linear-gradient(272.38deg, #FFFFFF 46.06%, #A9EAFA 81.53%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          WATER
        </motion.h1>
        <motion.div
          ref={buttonRef}
          initial="hidden"
          animate={buttonControls}
          variants={buttonVariant}
        >
          <ExploreBtn
            text="Explore"
            className="font-orbitron font-[700px] text-[15px]"
            onClick={openAboutModal}
          />
        </motion.div>
        <a
          href="#eforeveryone"
          onClick={openFeaturedEvent}
          aria-haspopup="dialog"
          className="mt-3 rounded-full border border-light-blue/40 bg-[#040e27]/80 px-5 py-3 text-center font-rajdhani text-sm font-bold tracking-wide text-light-blue hover:border-light-blue hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-blue"
        >
          Featured Event: Accessibility at NYU Game Center &rarr;
        </a>
      </div>

      {/* About Me Modal */}
      <AboutModal
        isOpen={isAboutModalOpen && !isDemoReelOpen}
        onClose={closeAboutModal}
        onOpenVideo={openVideoModal}
        onOpenDemoReel={openDemoReel}
      />

      {/* Video Modal (independent from About) */}
      <VideoModal
        isOpen={isVideoModalOpen}
        onClose={closeVideoModal}
        videoSrc={videoSrc}
      />

      {isDemoReelOpen && (
        <DemoReelModal onClose={closeDemoReel} />
      )}

      {isFeaturedEventOpen && (
        <FeaturedEvent onClose={closeFeaturedEvent} />
      )}

      {/* CSS for stars */}
      <style jsx>{`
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
          opacity: 0.3;
        }
      `}</style>
    </div>
  );
};

export default Hero;
