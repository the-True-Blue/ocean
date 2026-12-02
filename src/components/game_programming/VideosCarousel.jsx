import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import thumbnail1 from "../../assets/game_programming/videos/thumbnail1.png";
import thumbnail2 from "../../assets/game_programming/videos/thumbnail2.png";

const videos = [
  {
    id: "RgeSWx8a12w",
    title: "Gameplay Demo in Unreal Engine",
    description: "A gameplay demonstration of my custom combat system.",
    thumbnail: thumbnail1,
  },
  {
    id: "HGdTSO5WBwk",
    title: "Advanced Combat Mechanics",
    description: "A closer look at the combat prototype in action.",
    thumbnail: thumbnail2,
  },
];

const VideosCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const touchStart = useRef(null);
  const video = videos[activeIndex];

  const goToSlide = (index) => {
    setShowVideo(false);
    setActiveIndex((index + videos.length) % videos.length);
  };

  return (
    <div
      className="mx-auto w-full max-w-4xl"
      onTouchStart={(event) => {
        touchStart.current = event.target.closest("button, a, iframe")
          ? null
          : event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return;
        const distance = touchStart.current - event.changedTouches[0].clientX;
        touchStart.current = null;
        if (Math.abs(distance) > 50) goToSlide(activeIndex + (distance > 0 ? 1 : -1));
      }}
      onTouchCancel={() => { touchStart.current = null; }}
    >
      <div className="relative aspect-video overflow-hidden rounded-xl border border-light-blue bg-black shadow-[0_0_24px_#08e9fc55]">
        {showVideo ? (
          <iframe
            src={`https://www.youtube.com/embed/${video.id}`}
            title={video.title}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setShowVideo(true)}
            aria-label={`Watch ${video.title}`}
            className="group relative h-full w-full cursor-pointer focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-light-blue"
          >
            <img src={video.thumbnail} alt="" className="h-full w-full object-cover" />
            <span className="absolute bottom-4 left-4 flex h-14 w-14 items-center justify-center rounded-full border border-white/70 bg-cyan-400 text-blue-950 shadow-[0_0_20px_#08e9fc] group-hover:bg-cyan-200">
              <Play className="h-7 w-7 fill-current" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <button type="button" aria-label="Previous gameplay video" onClick={() => goToSlide(activeIndex - 1)} className="rounded-full border border-light-blue/50 p-3 text-light-blue hover:bg-cyan-400/20 focus-visible:outline-2">
          <ChevronLeft aria-hidden="true" />
        </button>
        <div className="flex gap-3">
          {videos.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Select ${item.title}`}
              aria-pressed={index === activeIndex}
              onClick={() => goToSlide(index)}
              className={`overflow-hidden rounded border-2 focus-visible:outline-2 focus-visible:outline-offset-4 ${index === activeIndex ? "border-light-blue" : "border-transparent opacity-60 hover:opacity-100"}`}
            >
              <img src={item.thumbnail} alt="" className="h-10 w-16 object-cover md:h-14 md:w-24" />
            </button>
          ))}
        </div>
        <button type="button" aria-label="Next gameplay video" onClick={() => goToSlide(activeIndex + 1)} className="rounded-full border border-light-blue/50 p-3 text-light-blue hover:bg-cyan-400/20 focus-visible:outline-2">
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
      <div className="mt-4 text-center font-rajdhani" aria-live="polite">
        <h3 className="text-xl font-bold">{video.title}</h3>
        <p className="mt-1 text-lg text-white/80">{video.description}</p>
      </div>
      <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer" className="mx-auto mt-3 block w-fit rounded px-3 py-2 text-sm text-light-blue underline underline-offset-4 focus-visible:outline-2">
        Watch on YouTube
      </a>
    </div>
  );
};

export default VideosCarousel;
