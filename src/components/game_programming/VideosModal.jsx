import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { CircleCheck, Settings, TriangleAlert, X } from "lucide-react";
import VideosCarousel from "./VideosCarousel";

const VideosModal = ({ onClose }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, []);

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-labelledby="sonic-combat-title"
      className="sonic-showcase fixed inset-0 m-auto max-h-[90dvh] w-[95vw] max-w-[1100px] overflow-y-auto rounded-2xl border border-light-blue/70 p-5 text-white md:p-10"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
        }
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
      }}
    >
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="font-rajdhani font-semibold tracking-widest text-light-blue">
            UNREAL ENGINE / GAMEPLAY &amp; TECHNICAL ART
          </p>
          <h2 id="sonic-combat-title" className="sonic-showcase__title mt-2 font-rajdhani text-2xl font-bold md:text-4xl">
            Sonic The Hedgehog Combat System
          </h2>
        </div>
        <button type="button" onClick={onClose} aria-label="Close Sonic combat showcase" autoFocus className="shrink-0 rounded-full border border-light-blue/50 p-2 text-light-blue hover:bg-cyan-400/20 focus-visible:outline-2 focus-visible:outline-offset-4">
          <X aria-hidden="true" />
        </button>
      </div>
      <VideosCarousel />
      <div className="mx-auto mt-8 grid max-w-4xl gap-4 md:grid-cols-3">
        <article className="sonic-showcase__card sonic-showcase__card--problem rounded-xl border border-yellow-300/60 p-5">
          <h3 className="flex items-center gap-3 font-orbitron font-bold text-light-blue"><TriangleAlert size={22} aria-hidden="true" />Problem</h3>
          <p className="mt-4 font-rajdhani text-lg">Fast-paced combat needs clear visual feedback so players can follow the action.</p>
        </article>
        <article className="sonic-showcase__card sonic-showcase__card--action rounded-xl border border-fuchsia-400/60 p-5">
          <h3 className="flex items-center gap-3 font-orbitron font-bold text-blue-300"><Settings size={22} aria-hidden="true" />Action</h3>
          <p className="mt-4 font-rajdhani text-lg">I built a custom combat system in Unreal Engine, connecting game mechanics with the visual player experience.</p>
        </article>
        <article className="sonic-showcase__card sonic-showcase__card--result rounded-xl border border-rose-400/60 p-5">
          <h3 className="flex items-center gap-3 font-orbitron font-bold text-purple-300"><CircleCheck size={22} aria-hidden="true" />Result</h3>
          <p className="mt-4 font-rajdhani text-lg">The gameplay videos show the combat prototype in action, from the overall demo to a closer look at its mechanics.</p>
        </article>
      </div>
      <p className="mx-auto mt-6 max-w-4xl text-center font-rajdhani text-sm text-blue-100">
        Fan-game prototype. Sonic the Hedgehog belongs to SEGA; third-party game
        assets are not presented as my original work.
      </p>
    </dialog>,
    document.body
  );
};

export default VideosModal;
