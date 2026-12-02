import React, { useState, useRef, useEffect, useContext } from "react";
import RocketThrust from "../RocketThrust";
import { BackgroundAnimationContext } from "../BackgroundAnimationContext";
import { motion as Motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

// Custom CSS for animation delays
const AnimationStyles = () => (
  <style>{`
    .animation-delay-300 {
      animation-delay: 300ms;
    }
    .animation-delay-500 {
      animation-delay: 500ms;
    }
    .animation-delay-700 {
      animation-delay: 700ms;
    }
    .animation-delay-1000 {
      animation-delay: 1000ms;
    }
    @keyframes floatBubble {
      0% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-10px);
      }
      100% {
        transform: translateY(0);
      }
    }
    .speech-bubble {
      animation: floatBubble 5s ease-in-out infinite;
      animation-play-state: running;
      will-change: transform;
    }
    .speech-bubble:hover {
      animation: floatBubble 2s ease-in-out infinite;
    }
  `}</style>
);
import rocket from "../../assets/video_editing/rocket.png";
import ps from "../../assets/video_editing/ps.png";
import ae from "../../assets/video_editing/ae.png";
import procreate from "../../assets/video_editing/technical_art/procreate-source.png";
import substanceDesigner from "../../assets/video_editing/technical_art/substance-designer-source.png";
import zbrush from "../../assets/video_editing/technical_art/zbrush-source.png";
import maya from "../../assets/video_editing/technical_art/maya-source.png";
import unrealEngine from "../../assets/video_editing/technical_art/unreal-engine-source.png";
import substancePainter from "../../assets/video_editing/technical_art/substance-painter-source.png";
import designerBubble from "../../assets/video_editing/technical_art/designer-bubble.svg";
import designerGloss from "../../assets/video_editing/technical_art/designer-gloss.svg";
import designerHighlight from "../../assets/video_editing/technical_art/designer-highlight.svg";
import zbrushBubble from "../../assets/video_editing/technical_art/zbrush-bubble.svg";
import zbrushGloss from "../../assets/video_editing/technical_art/zbrush-gloss.svg";
import zbrushHighlight from "../../assets/video_editing/technical_art/zbrush-highlight.svg";
import mayaBubble from "../../assets/video_editing/technical_art/maya-bubble.svg";
import mayaGloss from "../../assets/video_editing/technical_art/maya-gloss.svg";
import mayaHighlight from "../../assets/video_editing/technical_art/maya-highlight.svg";
import painterBubble from "../../assets/video_editing/technical_art/painter-bubble.svg";
import painterGloss from "../../assets/video_editing/technical_art/painter-gloss.svg";
import painterHighlight from "../../assets/video_editing/technical_art/painter-highlight.svg";
import unrealBubble from "../../assets/video_editing/technical_art/unreal-bubble.svg";
import background from "../../assets/video_editing/background.png";
import bubble from "../../assets/video_editing/bubble.png";
import CarouselModal from "./VideoProjectsCarousel";
import VfxOverviewModal from "./VfxOverviewModal";

const VideoEditing = () => {
  const [activeModal, setActiveModal] = useState(null);
  const orbitRef = useRef(null);
  const [orbitSize, setOrbitSize] = useState({ width: 0, height: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [isRocketHovered, setIsRocketHovered] = useState(false);
  const rocketRef = useRef(null);
  const bubbleRef = useRef(null);

  const titleControls = useAnimation();
  const bubbleControls = useAnimation();
  const rocketControls = useAnimation();

  const { ref: titleViewRef, inView: titleInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const { ref: bubbleViewRef, inView: bubbleInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const { ref: rocketViewRef, inView: rocketInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Start animations when elements enter viewport
  useEffect(() => {
    if (titleInView) {
      titleControls.start("visible");
    }
  }, [titleInView, titleControls]);

  useEffect(() => {
    if (bubbleInView) {
      bubbleControls.start("visible");
    }
  }, [bubbleInView, bubbleControls]);

  useEffect(() => {
    if (rocketInView) {
      rocketControls.start("visible");
    }
  }, [rocketInView, rocketControls]);

  const titleVariant = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 1.8,
        delay: 0.6,
        ease: "easeOut",
      },
    },
  };

  const bubbleVariant = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 2.4,
        delay: 0.6,
        ease: "easeOut",
      },
    },
  };

  const rocketVariant = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 2.2,
        delay: 1.2,
        ease: "easeOut",
      },
    },
  };

  const handleRocketHover = () => {
    setIsRocketHovered(true);
  };

  const handleRocketLeave = () => {
    setIsRocketHovered(false);
  };

  const orbitalElements = [
    {
      id: "ps",
      image: ps,
      duration: 20,
      radius: { mobile: 80, desktop: 120 },
      initialAngle: 0,
      size: "w-[68px] md:w-[112px]",
      zIndex: "z-20",
    },
    {
      id: "substance-designer",
      image: substanceDesigner,
      frame: {
        bubble: designerBubble, gloss: designerGloss, highlight: designerHighlight,
        left: 6, top: 3, size: 119, mirrored: false,
        groupBlend: "exclusion", imageBlend: "exclusion", logoInGroup: true,
      },
      duration: 20,
      radius: { mobile: 85, desktop: 130 },
      initialAngle: 45,
      size: "w-[68px] md:w-[112px]",
      zIndex: "z-10",
    },
    {
      id: "zbrush",
      image: zbrush,
      frame: {
        bubble: zbrushBubble, gloss: zbrushGloss, highlight: zbrushHighlight,
        left: 6, top: 4, size: 118, mirrored: true,
        groupBlend: "exclusion", imageBlend: "difference", logoInGroup: false,
      },
      duration: 20,
      radius: { mobile: 90, desktop: 140 },
      initialAngle: 90,
      size: "w-[68px] md:w-[112px]",
      zIndex: "z-30",
    },
    {
      id: "maya",
      image: maya,
      frame: {
        bubble: mayaBubble, gloss: mayaGloss, highlight: mayaHighlight,
        left: 10, top: 8, size: 110, mirrored: true,
        imageBlend: "lighten", logoInGroup: true,
      },
      duration: 20,
      radius: { mobile: 95, desktop: 150 },
      initialAngle: 135,
      size: "w-[68px] md:w-[112px]",
      zIndex: "z-0",
    },
    {
      id: "unreal-engine",
      image: unrealEngine,
      frame: {
        bubble: unrealBubble, left: 11, top: 8, size: 109,
        imageBlend: "luminosity", rotation: 24.77, logoInGroup: false,
      },
      duration: 20,
      radius: { mobile: 90, desktop: 140 },
      initialAngle: 180,
      size: "w-[68px] md:w-[112px]",
      zIndex: "z-20",
    },
    {
      id: "substance-painter",
      image: substancePainter,
      frame: {
        bubble: painterBubble, gloss: painterGloss, highlight: painterHighlight,
        left: 9, top: 7, size: 112, mirrored: true,
        imageBlend: "hard-light", logoInGroup: true,
      },
      duration: 20,
      radius: { mobile: 85, desktop: 130 },
      initialAngle: 225,
      size: "w-[68px] md:w-[112px]",
      zIndex: "z-10",
    },
    {
      id: "after-effects",
      image: ae,
      duration: 20,
      radius: { mobile: 90, desktop: 140 },
      initialAngle: 270,
      size: "w-[68px] md:w-[112px]",
      zIndex: "z-20",
    },
    {
      id: "procreate",
      image: procreate,
      frame: {
        bubble: unrealBubble, left: 23, top: 21, size: 84,
        logoInGroup: false,
      },
      duration: 20,
      radius: { mobile: 85, desktop: 130 },
      initialAngle: 315,
      size: "w-[68px] md:w-[112px]",
      zIndex: "z-10",
    },
  ];

  // Function to update size and detect if mobile
  const updateSizeAndDevice = () => {
    if (orbitRef.current) {
      const width = orbitRef.current.offsetWidth;
      const height = orbitRef.current.offsetHeight;
      setOrbitSize({ width, height });
      setIsMobile(window.innerWidth < 768);
    }
  };

  // Function to prevent event propagation between overlapping elements
  useEffect(() => {
    const bubbleElement = bubbleRef.current;
    const rocketElement = rocketRef.current;

    if (bubbleElement && rocketElement) {
      const handleBubbleMouseEnter = (e) => {
        e.stopPropagation();
      };

      bubbleElement.addEventListener("mouseenter", handleBubbleMouseEnter);

      return () => {
        bubbleElement.removeEventListener("mouseenter", handleBubbleMouseEnter);
      };
    }
  }, []);

  useEffect(() => {
    updateSizeAndDevice();
    window.addEventListener("resize", updateSizeAndDevice);
    return () => window.removeEventListener("resize", updateSizeAndDevice);
  }, []);

  const openModal = () => setActiveModal("overview");
  const closeModal = () => setActiveModal(null);

  return (
    <div id="real-time-vfx" className="w-full h-[759px] relative overflow-hidden scroll-mt-24">
      <AnimationStyles />
      <div
        className="absolute inset-0 h-full bg-center bg-cover md:-right-0 -right-[260px] bg-no-repeat md:bg-cover xl:!bg-[length:100%_100%]"
        style={{ backgroundImage: `url(${background})` }}
      ></div>

      {/* Content */}
      <div className="relative z-10 w-full">
        <Motion.h1
          ref={titleViewRef}
          initial="hidden"
          animate={titleControls}
          variants={titleVariant}
          className="font-orbitron flex items-center justify-center md:justify-end md:me-8 px-4 md:px-0 font-black text-white text-[26.53px] md:text-[40px] text-start 
          [text-shadow:_3px_6px_4px_rgba(52,140,240,1)] drop-shadow-xl pt-[46px]"
        >
          <span>
            Real-Time VFX Particle Systems &amp; <br /> Materials
          </span>
        </Motion.h1>

        <div className="relative">
          <Motion.div
            ref={bubbleViewRef}
            initial="hidden"
            animate={bubbleControls}
            variants={bubbleVariant}
            className="absolute right-10 md:right-[500px] flex items-center justify-center mt-[43px] bg-cover md:w-[262.53px] md:h-[230.53px] w-[135px] h-[130px] bg-no-repeat speech-bubble"
            style={{ backgroundImage: `url(${bubble})` }}
          >
            <h2 className="text-[7px] md:text-[14px] md:w-52 text-center w-20 text-white font-orbitron leading-[1.5]">
              Explore real-time particle systems, water shaders, and materials,
              supported by digital art and motion design.
            </h2>
          </Motion.div>
        </div>

        <div className="absolute top-[350px] md:top-25 right-1/2 md:right-5 transform translate-x-1/2 md:translate-x-0 rocket-container">
          <div
            ref={orbitRef}
            className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px]"
          >
            <Motion.div
              ref={rocketViewRef}
              initial="hidden"
              animate={rocketControls}
              variants={rocketVariant}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50"
              onMouseEnter={handleRocketHover}
              onMouseLeave={handleRocketLeave}
            >
              <div
                className="absolute inset-0 bg-blue-400 blur-md rounded-full scale-110 -z-10 transition-opacity duration-500"
                style={{
                  opacity: isRocketHovered ? 0.7 : 0,
                  pointerEvents: "none",
                }}
              ></div>

              {/* Engine thrust - behind the rocket */}
              <div
                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-6 md:w-10 -z-5"
                style={{
                  opacity: isRocketHovered ? 1 : 0,
                  transition: "opacity 300ms ease",
                  pointerEvents: "none",
                }}
              >
                <div className="h-16 md:h-24 animate-pulse bg-gradient-to-t from-orange-500 via-yellow-400 to-transparent rounded-b-full"></div>
              </div>

              {/* Rocket image - on top of the thrust */}
              <img
                src={rocket}
                alt="rocket"
                className="h-[209px] md:h-[366.67px] w-auto object-cover relative z-10 transition-transform ease-in-out duration-500"
                style={{
                  transform: isRocketHovered ? "rotate(0deg)" : "rotate(25deg)",
                  transformOrigin: "center center",
                  willChange: "transform",
                }}
              />

              {/* Sparkles - only visible on hover */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  opacity: isRocketHovered ? 1 : 0,
                  transition: "opacity 300ms ease",
                }}
              >
                <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-white rounded-full animate-ping"></div>
                <div className="absolute top-1/4 right-1/3 w-3 h-3 bg-yellow-300 rounded-full animate-ping animation-delay-300"></div>
                <div className="absolute bottom-1/3 left-1/2 w-2 h-2 bg-blue-400 rounded-full animate-ping animation-delay-700"></div>
                <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-white rounded-full animate-ping animation-delay-1000"></div>
                <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-yellow-200 rounded-full animate-ping animation-delay-500"></div>
              </div>
            </Motion.div>

            {/* Orbital elements */}
            {orbitalElements.map((item) => (
              <OrbitalElement
                key={item.id}
                item={item}
                containerSize={orbitSize}
                isMobile={isMobile}
              />
            ))}
          </div>
          <div className="absolute bottom-25 left-0 w-[300px] h-[300px] z-20">
            <RocketThrust />
          </div>
        </div>

        <div
          className="top-125 md:top-135 right-38 absolute hidden md:block z-50"
        >
          <button
            className="text-white font-rajdhani font-[700] text-[48px] rounded-full px-[63px] py-[4px] bg-linear-to-r from-[#3BACE2] from-5% via-[#1270DC] via-75% to-[#4EF5FF] to-[100%] backdrop-blur-3xl hover:shadow-lg hover:shadow-blue-400/50 transition-all duration-300 transform hover:scale-105 active:scale-95 animate-pulse"
            onClick={openModal}
          >
            View
          </button>
        </div>
      </div>
      <div
        className="bottom-[32px] md:hidden left-1/2 transform -translate-x-1/2 absolute z-50"
      >
        <button
          className="text-white font-rajdhani font-[700] text-[32px] rounded-4xl px-[49px] py-[4px] bg-linear-to-r from-[#3BACE2] from-5% via-[#1270DC] via-75% to-[#4EF5FF] to-[100%] backdrop-blur-3xl hover:shadow-lg hover:shadow-blue-400/50 transition-all duration-300 transform hover:scale-105 active:scale-95 animate-pulse"
          onClick={openModal}
        >
          View
        </button>
      </div>

      {activeModal === "overview" && (
        <VfxOverviewModal
          onClose={closeModal}
          onViewVideos={() => setActiveModal("videos")}
        />
      )}
      {activeModal === "videos" && (
        <CarouselModal isOpen onClose={closeModal} />
      )}
    </div>
  );
};

// Orbital element component with improved positioning and entrance animation
const OrbitalElement = ({ item, containerSize, isMobile }) => {
  const isBackgroundPaused = useContext(BackgroundAnimationContext);
  const [position, setPosition] = useState({ x: 0, y: 0, z: 0 });
  const controls = useAnimation();
  const { ref: elementInViewRef, inView: elementInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Start animation when element enters viewport
  useEffect(() => {
    if (elementInView) {
      controls.start("visible");
    }
  }, [elementInView, controls]);

  // Effect for circular animation
  useEffect(() => {
    let startTime = null;
    let animationFrameId = null;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const elapsedSeconds = elapsed / 1000;

      const centerX = containerSize.width / (isMobile ? 2 : 2.5);
      const centerY = containerSize.height / 2;

      const radius = isMobile ? item.radius.mobile : item.radius.desktop;

      const radiusX = radius * (containerSize.width / (isMobile ? 250 : 350));
      const radiusY = radius * (containerSize.height / (isMobile ? 300 : 350));

      const angleOffset = (elapsedSeconds / item.duration) * 2 * Math.PI;
      const angle = (item.initialAngle * Math.PI) / 180 + angleOffset;

      const x = centerX + radiusX * Math.cos(angle);
      const y = centerY + radiusY * Math.sin(angle);

      const z = Math.sin(angle) * 40;

      setPosition({ x, y, z });
      animationFrameId = requestAnimationFrame(animate);
    };

    // Only start animation if container has dimensions
    if (!isBackgroundPaused && containerSize.width > 0 && containerSize.height > 0) {
      animationFrameId = requestAnimationFrame(animate);
    }

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [item, containerSize, isMobile, isBackgroundPaused]);

  // Calculate z-index dynamically
  const dynamicZIndex = Math.round(position.z + 50);

  // Define animation variants
  const orbitalElementVariant = {
    hidden: { opacity: 0, scale: 0.6 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1.8,
        delay: 1.5 + item.initialAngle / 120, // Stagger effect based on angle
        ease: "easeOut",
      },
    },
  };

  return (
    <Motion.div
      ref={elementInViewRef}
      initial="hidden"
      animate={controls}
      variants={orbitalElementVariant}
      className={`absolute ${item.size} pointer-events-none`}
      style={{
        left: position.x,
        top: position.y,
        zIndex: dynamicZIndex,
        x: "-50%",
        y: "-50%",
        transition: "none",
        filter: position.z < 0 ? "brightness(0.7)" : "brightness(1)",
        scale: 1 + position.z / 400,
        willChange: "transform, filter",
      }}
    >
      {item.frame ? (
        <SoftwareBubble item={item} />
      ) : (
        <img src={item.image} alt={`orbital-${item.id}`} className="w-full h-auto" />
      )}
    </Motion.div>
  );
};

const SoftwareBubble = ({ item }) => {
  const frame = item.frame;
  const logo = (
    <img
      src={item.image}
      alt={`orbital-${item.id}`}
      className="absolute"
      style={{
        left: frame.left,
        top: frame.top,
        width: frame.size,
        height: frame.size,
        mixBlendMode: frame.imageBlend,
        transform: frame.rotation ? `rotate(${frame.rotation}deg)` : undefined,
      }}
    />
  );

  return (
    <div className="relative aspect-[130.771/126.316] w-full [--tool-scale:0.52] md:[--tool-scale:0.8565]">
      <div
        className="absolute left-0 top-0 h-[126.316px] w-[130.771px]"
        style={{ transform: "scale(var(--tool-scale))", transformOrigin: "top left" }}
      >
        <div style={{ mixBlendMode: frame.groupBlend }}>
          <img
            src={frame.bubble}
            alt=""
            className="absolute left-0 top-0"
            style={{
              transform: frame.mirrored ? "scaleX(-1)" : undefined,
              mixBlendMode: frame.groupBlend,
            }}
          />
          {frame.logoInGroup && logo}
          {frame.highlight && (
            <img
              src={frame.highlight}
              alt=""
              className="absolute"
              style={{
                left: frame.mirrored ? 69.38 : 32.89,
                top: 4.23,
                transform: frame.mirrored
                  ? "rotate(-158.85deg) skewX(-1.37deg) scaleY(-1)"
                  : "rotate(-21.15deg) skewX(1.37deg)",
                mixBlendMode: frame.groupBlend,
              }}
            />
          )}
          {frame.gloss && (
            <img
              src={frame.gloss}
              alt=""
              className="absolute"
              style={{
                left: frame.mirrored ? 22 : 20,
                top: 3,
                transform: frame.mirrored
                  ? "rotate(178.74deg) skewX(0.11deg) scaleY(-1)"
                  : "rotate(1.26deg) skewX(-0.11deg)",
                mixBlendMode: frame.groupBlend,
              }}
            />
          )}
        </div>
        {!frame.logoInGroup && logo}
      </div>
    </div>
  );
};

export default VideoEditing;
