import { useCallback, useEffect, useRef, useState } from "react";

// Must match the .pm-*-out animation length in index.css
const CLOSE_MS = 220;

const ArrowIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M6 14L14 6M14 6H7.5M14 6V12.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ChevronIcon = ({ direction }) => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path
      d={direction === "left" ? "M12 5l-5 5 5 5" : "M8 5l5 5-5 5"}
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
    />
  </svg>
);

const ProjectModal = ({ project, onClose }) => {
  const [activeImage, setActiveImage] = useState(0);
  const [closing, setClosing] = useState(false);
  const closeTimer = useRef(null);
  const closeButtonRef = useRef(null);

  // Reset the slide and closing state whenever a project opens or closes.
  // Adjusting state during render (rather than in an effect) avoids an
  // extra render pass — see https://react.dev/learn/you-might-not-need-an-effect
  const slug = project?.slug ?? null;
  const [renderedSlug, setRenderedSlug] = useState(slug);
  if (slug !== renderedSlug) {
    setRenderedSlug(slug);
    setActiveImage(0);
    setClosing(false);
  }

  const slideCount = project?.screenshots.length ?? 0;
  const hasSlides = !project?.video && slideCount > 1;

  // Play the exit animation, then tell the parent to unmount us
  const requestClose = useCallback(() => {
    setClosing(true);
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(onClose, CLOSE_MS);
  }, [onClose]);

  const goTo = useCallback(
    (step) => setActiveImage((i) => (i + step + slideCount) % slideCount),
    [slideCount]
  );

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  // Keyboard: Escape closes, arrow keys flip slides. Also lock page scroll
  // and move focus into the dialog while it's open.
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") requestClose();
      if (hasSlides && e.key === "ArrowRight") goTo(1);
      if (hasSlides && e.key === "ArrowLeft") goTo(-1);
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus({ preventScroll: true });

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, requestClose, goTo, hasSlides]);

  if (!project) return null;

  const currentImage = project.screenshots[activeImage];

  return (
    <div
      className={`pm-overlay ${closing ? "is-closing" : ""}`}
      onClick={requestClose}
    >
      <div
        className="pm-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pm-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          className="pm-close"
          onClick={requestClose}
          aria-label="Close"
        >
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>

        {/* ---------- Media ---------- */}
        <div className={`pm-media ${project.video ? "has-video" : ""} ${hasSlides ? "has-slides" : ""}`}>
          {project.video ? (
            <video
              src={project.video}
              controls
              loop
              autoPlay
              playsInline
              className="pm-video"
            />
          ) : (
            <>
              {/* Blurred copy fills the empty space around tall images */}
              <img className="pm-media-backdrop" src={currentImage} alt="" aria-hidden="true" />

              {project.screenshots.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={`${project.title} screenshot ${i + 1} of ${slideCount}`}
                  className={`pm-slide ${i === activeImage ? "is-active" : ""}`}
                  aria-hidden={i !== activeImage}
                />
              ))}

              {hasSlides && (
                <>
                  <button className="pm-nav prev" onClick={() => goTo(-1)} aria-label="Previous screenshot">
                    <ChevronIcon direction="left" />
                  </button>
                  <button className="pm-nav next" onClick={() => goTo(1)} aria-label="Next screenshot">
                    <ChevronIcon direction="right" />
                  </button>
                  <div className="pm-dots">
                    {project.screenshots.map((src, i) => (
                      <button
                        key={src}
                        className={`pm-dot ${i === activeImage ? "is-active" : ""}`}
                        onClick={() => setActiveImage(i)}
                        aria-label={`Show screenshot ${i + 1}`}
                        aria-current={i === activeImage}
                      />
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </div>

        {/* ---------- Content ---------- */}
        <div className="pm-body">
          <header className="pm-header">
            <h3 id="pm-title">{project.title}</h3>
            <p className="pm-tagline">{project.tagline}</p>
          </header>

          <div className="pm-grid">
            <div className="pm-main">
              <p className="pm-description">{project.description}</p>

              <h4 className="pm-label">Highlights</h4>
              <ul className="pm-features">
                {project.features.map((feature) => (
                  <li key={feature}>
                    <span className="pm-check"><CheckIcon /></span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="pm-side">
              <h4 className="pm-label">Built with</h4>
              <div className="pm-stack">
                {project.techStack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="pm-actions">
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noreferrer" className="pm-btn primary">
                    {project.demoLabel ?? "Live Demo"}
                    <ArrowIcon />
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" className="pm-btn">
                    <GitHubIcon />
                    View Source
                  </a>
                )}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
