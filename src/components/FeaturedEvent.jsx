import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowDownRight, CalendarDays, ChevronLeft, ChevronRight, ExternalLink, FileText, Users, X } from "lucide-react";
import "./FeaturedEvent.css";

const photoSources = import.meta.glob("../assets/eforeveryone_event/*-web.webp", {
  eager: true, query: "?url", import: "default",
});
const thumbnailSources = import.meta.glob("../assets/eforeveryone_event/*-thumb.webp", {
  eager: true, query: "?url", import: "default",
});
const photos = [
  ["IMG_9974", "Presenting colorblindness post-processing code during the accessibility workshop."],
  ["IMG_9976", "Discussing input and mobility with adaptive-controller examples on the presentation screen."],
  ["IMG_9972", "A live Unity demonstration with a visual effect and its implementation projected on screen."],
  ["IMG_9973", "Continuing the Unity demonstration with a character visible in the scene."],
  ["IMG_9978", "Walking through input-mapping code during the workshop."],
  ["IMG_9979", "Presenting a test-case formula for evaluating accessibility."],
  ["IMG_9982", "A participant workstation with a game menu and controller configuration open."],
  ["IMG_9984", "A participant game project displayed on a laptop and external monitor."],
].map(([id, caption]) => ({
  src: photoSources[`../assets/eforeveryone_event/${id}-web.webp`],
  thumbnail: thumbnailSources[`../assets/eforeveryone_event/${id}-thumb.webp`],
  caption,
}));
const slideDeck = `${import.meta.env.BASE_URL}documents/e-for-everyone-workshop.pdf`;
const postmortemUrl = "https://the-true-blue.itch.io/who-is-where/devlog/1823764/devlog-2-postmortem-crafting-atmosphere-tech-art-inclusive-design";

function FeaturedEvent({ onClose }) {
  const dialogRef = useRef(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [failedPhotos, setFailedPhotos] = useState([]);
  const photo = photos[photoIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    dialog.showModal();
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [onClose]);

  return createPortal(
    <dialog
      ref={dialogRef}
      className="featured-event"
      aria-labelledby="featured-event-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) {
          onClose();
        }
      }}
    >
      <div className="featured-event__inner">
        <div className="featured-event__topbar">
          <div className="featured-event__eyebrow">
            <span className="featured-event__marker" aria-hidden="true" />
            Featured event / Community &amp; leadership
          </div>
          <button type="button" className="featured-event__close" onClick={onClose} aria-label="Close featured event" autoFocus>
            <X size={26} aria-hidden="true" />
          </button>
        </div>
        <div className="featured-event__heading">
          <div>
            <p className="featured-event__college">NYU Game Center / Game Design Days</p>
            <h2 id="featured-event-title">
              E for Everyone<span>: How Accessible Is Your Game?</span>
            </h2>
            <p className="featured-event__venue">Microsoft Experience Center NYC · Floor 3</p>
          </div>
          <p className="featured-event__date">
            <CalendarDays size={18} aria-hidden="true" />
            <span><time dateTime="2026-11-30">November 30, 2026</time><br />4–7 PM Eastern</span>
          </p>
        </div>

        <div className="featured-event__grid">
          <div className="featured-event__media">
            <figure aria-label="Workshop photo gallery">
              <div className="featured-event__photo-frame">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  width="1600"
                  height="1200"
                  onError={() => setFailedPhotos((failed) => failed.includes(photoIndex) ? failed : [...failed, photoIndex])}
                />
              </div>
              {failedPhotos.includes(photoIndex) && (
                <p role="alert" className="featured-event__photo-error">This photo could not be loaded. Select another workshop photo below.</p>
              )}
              <div className="featured-event__gallery-controls">
                <button type="button" aria-label="Previous workshop photo" onClick={() => setPhotoIndex((index) => (index + photos.length - 1) % photos.length)}><ChevronLeft size={22} aria-hidden="true" /></button>
                <span aria-live="polite" aria-atomic="true">Photo {photoIndex + 1} of {photos.length}</span>
                <button type="button" aria-label="Next workshop photo" onClick={() => setPhotoIndex((index) => (index + 1) % photos.length)}><ChevronRight size={22} aria-hidden="true" /></button>
              </div>
              <figcaption>{photo.caption}</figcaption>
            </figure>
            <div className="featured-event__thumbnails" role="group" aria-label="Choose a workshop photo">
              {photos.map((item, index) => (
                <button key={item.src} type="button" aria-label={`Show photo ${index + 1}: ${item.caption}`} aria-pressed={index === photoIndex} onClick={() => setPhotoIndex(index)}>
                  <img src={item.thumbnail} alt="" width="240" height="180" loading="lazy" />
                </button>
              ))}
            </div>
            <div className="featured-event__resources">
              <a className="featured-event__resource featured-event__resource--primary" href={slideDeck} target="_blank" rel="noopener noreferrer"><FileText size={20} aria-hidden="true" /> View workshop slides <span>(PDF)</span><ExternalLink size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
              <a className="featured-event__resource" href={postmortemUrl} target="_blank" rel="noopener noreferrer">Read the game’s technical postmortem <ExternalLink size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
              <p className="featured-event__label">Event announcements</p>
              <div className="featured-event__announcements">
                <a href="https://lnkd.in/p/g2PXZdKq" target="_blank" rel="noopener noreferrer">LinkedIn <ExternalLink size={14} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
                <a href="https://www.instagram.com/nyugamecenter/p/DgIKgHwibyZ/" target="_blank" rel="noopener noreferrer">NYU Game Center on Instagram <ExternalLink size={14} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
              </div>
            </div>
          </div>

          <div className="featured-event__story">
            <span className="featured-event__label">My role / Workshop lead &amp; technical artist</span>
            <h3>Accessibility starts<br />with the first idea.</h3>
            <p>
              I led this NYU Game Design Days accessibility workshop at the Microsoft Experience Center NYC for about 25 students and indie developers. Using my Unity horror game “Who Is Where?”, I showed how player-controlled accessibility can preserve atmosphere while removing design barriers.
            </p>
            <ol className="featured-event__steps">
              <li><span aria-hidden="true">01</span><div><h4>Turn technical art into access</h4><p>The Unity 6 URP demo connected visual comfort, readability, captions, and single-press inputs. A master VFX control scales bloom, flashes, and camera shake from 100% to 0%, while keeping audio and captions available.</p></div></li>
              <li><span aria-hidden="true">02</span><div><h4>Teach, then put it into practice</h4><p>The hands-on workshop was the strongest part of the event. Participants brought their own projects into peer playtesting, with a challenge: find a distinctive way to make their game more accessible.</p></div></li>
              <li><span aria-hidden="true">03</span><div><h4>Learn from the industry</h4><p>I assembled guest insights from experienced developers at Riot Games, Xbox Game Studios, Crunchyroll, and GalaxyTrail to bring additional accessibility perspectives to students.</p></div></li>
            </ol>
            <details className="featured-event__technical">
              <summary>Inside the “Who Is Where?” demo</summary>
              <ul>
                <li><strong>One settings system.</strong> C# events keep the HUD, menus, visual effects, and outlines in sync, with preferences saved between sessions.</li>
                <li><strong>Readable visual cues.</strong> An unlit inverted-hull Shader Graph outlines 3D characters; flat clues use border lines. Color-vision presets combine URP post-processing with clue and outline re-tinting.</li>
                <li><strong>More than sound alone.</strong> Separate caption slots show spoken dialogue and bracketed sound descriptions on a dark backing plate.</li>
                <li><strong>Flexible controls and motion.</strong> Single-press actions, live remapping, and keyboard backups support different input setups. At 0% VFX, the key-card menu opens instantly and its background video pauses.</li>
              </ul>
              <p>These are the demo’s design and implementation features, not a claim that every player’s access needs have been validated.</p>
            </details>
            <div className="featured-event__reflection">
              <h4>What I would improve</h4>
              <p>Adaptive-controller connectivity did not work reliably during the session. My next step is more thorough hardware compatibility testing and a full setup rehearsal before future demos. Accessible design needs dependable delivery, too.</p>
            </div>
            <a className="featured-event__link" href="#game-programming">
              Explore my game development work <ArrowDownRight size={19} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="featured-event__takeaways" aria-label="Workshop highlights">
          <div><Users size={24} aria-hidden="true" /><p><strong>~25</strong><span>Students and indie developers attended</span></p></div>
          <div><p><strong>Hands-on learning</strong><span>Technical art meets accessible game design</span></p></div>
          <div><p><strong>Peer playtesting</strong><span>Feedback on participants’ own game projects</span></p></div>
        </div>
      </div>
    </dialog>,
    document.body
  );
}

export default FeaturedEvent;
