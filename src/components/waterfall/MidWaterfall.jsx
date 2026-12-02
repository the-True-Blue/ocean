import React from "react";
import ArtCollectionCarousel from "./ArtCollectionCarousel";

const MidWaterfall = () => {
  return (
    <div className="w-full md:h-[745px] h-[500px]">
      <div
        className="w-full h-full flex justify-center items-center"
      >
        {/* carousel component */}
        <div className="container mx-auto px-4">
          <ArtCollectionCarousel />
        </div>
      </div>
    </div>
  );
};

export default MidWaterfall;
