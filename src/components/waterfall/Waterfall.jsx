import React, { useEffect, useRef } from "react";

const Waterfall = () => {
  const textRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-in-visible");
          }
        });
      },
      {
        threshold: 0.8,
      }
    );

    if (textRef.current) observer.observe(textRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full md:h-[1355px] h-[750px] relative overflow-hidden">
      <div
        ref={textRef}
        className="absolute top-[58%] xl:top-[74%] w-full opacity-0 transition-opacity duration-1000 ease-in-out fade-in"
      >
        <div className="text-white flex justify-between px-[1.5%] font-poppins font-black text-center">
          <div className="flex w-[30%] md:w-[26%] flex-col items-center">
            <h2 className="text-[clamp(24px,7vw,100px)] tracking-[0.05em] leading-none">
              TECH
            </h2>
            <p className="mt-5 md:mt-12 text-[clamp(20px,3.5vw,48px)] tracking-[0.1em] leading-none">
              Artist
            </p>
          </div>
          <div className="flex w-[30%] md:w-[26%] flex-col items-center">
            <h2 className="text-[clamp(24px,7vw,100px)] tracking-[0.05em] leading-none">
              VFX
            </h2>
            <p className="mt-5 md:mt-12 text-[clamp(20px,3.5vw,48px)] tracking-[0.1em] leading-none">
              Artist
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Waterfall;
