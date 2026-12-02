import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Droplets, Layers, Sparkles, X } from "lucide-react";

const VfxOverviewModal = ({ onClose, onViewVideos }) => {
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

  const linkClass = "mt-5 inline-flex items-center gap-2 font-rajdhani text-lg font-bold text-light-blue hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4";

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-labelledby="vfx-overview-title"
      className="fixed inset-0 m-auto max-h-[90dvh] w-[95vw] max-w-[1100px] overflow-y-auto overscroll-contain rounded-2xl border border-light-blue/70 bg-linear-to-br from-[#0464d4b8] via-[#06132ee8] to-[#102561d9] p-5 text-white shadow-[0_0_24px_#08e9fc40,inset_0_0_24px_#08e9fc10] backdrop-blur-md backdrop:bg-[#02091655] backdrop:backdrop-blur-sm md:p-9"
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
          <p className="font-rajdhani font-bold tracking-widest text-light-blue">
            TECHNICAL ART
          </p>
          <h2 id="vfx-overview-title" className="mt-2 font-orbitron text-xl font-bold leading-snug md:text-3xl">
            Real-Time VFX &amp; Materials
          </h2>
          <p className="mt-4 max-w-3xl font-rajdhani text-lg text-blue-100">
            Connecting art and gameplay through shaders, particle systems,
            lighting, and motion. Explore the work already available while
            dedicated effects and material breakdowns take shape.
          </p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close VFX overview" autoFocus className="shrink-0 rounded-full border border-light-blue/50 p-2 text-light-blue hover:bg-cyan-400/20 focus-visible:outline-2 focus-visible:outline-offset-4">
          <X aria-hidden="true" />
        </button>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-xl border border-light-blue/30 bg-cyan-400/5 p-5">
          <Droplets className="mb-4 text-light-blue" aria-hidden="true" />
          <h3 className="font-orbitron text-lg font-bold">Water Shaders &amp; Materials</h3>
          <p className="mt-3 font-rajdhani text-lg text-blue-100">
            My interest in water shaders and special effects connects surface,
            lighting, and motion. The demo reel brings my creative work together.
          </p>
          <a href="#demo-reel" onClick={onClose} className={linkClass}>Watch demo reel <ArrowUpRight size={18} aria-hidden="true" /></a>
        </article>
        <article className="rounded-xl border border-light-blue/30 bg-cyan-400/5 p-5">
          <Sparkles className="mb-4 text-light-blue" aria-hidden="true" />
          <h3 className="font-orbitron text-lg font-bold">Gameplay &amp; Visual Feedback</h3>
          <p className="mt-3 font-rajdhani text-lg text-blue-100">
            Clear visual feedback helps players follow the action. See my Unreal
            combat prototype in the Sonic gameplay showcase.
          </p>
          <a href="#sonic-fan-game" onClick={onClose} className={linkClass}>View gameplay <ArrowUpRight size={18} aria-hidden="true" /></a>
        </article>
        <article className="rounded-xl border border-light-blue/30 bg-cyan-400/5 p-5">
          <Layers className="mb-4 text-light-blue" aria-hidden="true" />
          <h3 className="font-orbitron text-lg font-bold">Assets &amp; Environments</h3>
          <p className="mt-3 font-rajdhani text-lg text-blue-100">
            Explore 3D props and environments alongside the art and material
            work that supports my technical-art practice.
          </p>
          <a href="#3d-art" onClick={onClose} className={linkClass}>Explore 3D work <ArrowUpRight size={18} aria-hidden="true" /></a>
        </article>
      </div>
      <div className="mt-6 border-t border-light-blue/25 pt-5">
        <h3 className="font-orbitron font-bold">Supporting Art &amp; Motion</h3>
        <p className="mt-2 font-rajdhani text-lg text-blue-100">
          The existing video collection remains available here while I prepare
          replacement footage for this section.
        </p>
        <button type="button" onClick={onViewVideos} className={linkClass}>
          Browse video editing &amp; motion work <ArrowUpRight size={18} aria-hidden="true" />
        </button>
      </div>
    </dialog>,
    document.body
  );
};

export default VfxOverviewModal;
