
import { useEffect, useRef, useState } from "react";
import {
  X,
  ExternalLink,
  Github,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
} from "lucide-react";
import Media from "./Media";

function Block({ title, children }) {
  return (
    <div>
      <h3 className="text-sm font-medium">{title}</h3>
      <div className="mt-3 text-[15px] leading-relaxed text-mute">
        {children}
      </div>
    </div>
  );
}

export default function ProjectDetail({ project, onClose }) {
  const closeRef = useRef(null);
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    const previous = document.activeElement;

    const onKey = (e) => {
      if (e.key === "Escape") {
        if (activeImage !== null) {
          setActiveImage(null);
        } else {
          onClose();
        }
      }

      if (activeImage !== null) {
        if (e.key === "ArrowRight") {
          setActiveImage((prev) => (prev + 1) % screenshots.length);
        }

        if (e.key === "ArrowLeft") {
          setActiveImage(
            (prev) => (prev - 1 + screenshots.length) % screenshots.length
          );
        }
      }
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previous?.focus?.();
    };
  }, [onClose, activeImage]);

  const {
    title,
    category,
    year,
    status,
    placeholder,
    fullDescription,
    problem,
    role,
    keyFeatures = [],
    technologies = [],
    screenshots = [],
    liveDemoUrl,
    githubUrl,
  } = project;

  const shots = screenshots.length ? screenshots : [null, null];

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-0 backdrop-blur-sm sm:items-center sm:p-6"
        onMouseDown={(e) =>
          e.target === e.currentTarget && onClose()
        }
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-title"
          className="pop max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-2xl bg-paper sm:rounded-2xl"
        >
          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-paper/90 px-6 py-5 backdrop-blur md:px-10">
            <div>
              <p className="flex flex-wrap items-center gap-2 text-sm text-mute">
                <span>{category}</span>
                {year && <span>{year}</span>}
                {status && (
                  <span className="rounded-full bg-neutral-200 px-2 py-0.5 text-xs text-ink">
                    {status}
                  </span>
                )}
              </p>

              <h2
                id="project-title"
                className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl"
              >
                {title}
                {placeholder && (
                  <span className="sr-only"> (sample content)</span>
                )}
              </h2>
            </div>

            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="rounded-full border border-line p-2 hover:border-ink"
            >
              <X size={18} />
            </button>
          </div>

          <div className="space-y-10 px-6 py-8 md:px-10 md:py-10">
            {(liveDemoUrl || githubUrl) && (
              <div className="flex flex-wrap gap-3">
                {liveDemoUrl && (
                  <a
                    href={liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <ExternalLink size={16} /> Live Demo
                  </a>
                )}

                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <Github size={16} /> GitHub
                  </a>
                )}
              </div>
            )}

            <div className="grid gap-10 md:grid-cols-2">
              {fullDescription && (
                <Block title="Overview">
                  <p>{fullDescription}</p>
                </Block>
              )}

              {problem && (
                <Block title="Problem being solved">
                  <p>{problem}</p>
                </Block>
              )}

              {role && (
                <Block title="My role and contributions">
                  <p>{role}</p>
                </Block>
              )}

              {keyFeatures.length > 0 && (
                <Block title="Key features">
                  <ul className="list-disc space-y-1.5 pl-5 marker:text-neutral-400">
                    {keyFeatures.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </Block>
              )}
            </div>

            {technologies.length > 0 && (
              <Block title="Technologies used">
                <ul className="flex flex-wrap gap-2">
                  {technologies.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </Block>
            )}

            <Block title="Screenshots">
              <p className="mb-3 text-xs text-mute">
                Click any image to view it in full size.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                {shots.map((s, i) => (
                  <figure
                    key={s || i}
                    onClick={() => s && setActiveImage(i)}
                    className={`group relative aspect-[16/10] overflow-hidden rounded-xl border border-line ${
                      s ? "cursor-zoom-in" : ""
                    }`}
                  >
                    <Media
                      src={s}
                      alt={`${title} screenshot ${i + 1}`}
                      label="Screenshot placeholder"
                    />

                    {s && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover:bg-black/30 group-hover:opacity-100">
                        <ZoomIn className="text-white" size={32} />
                      </div>
                    )}
                  </figure>
                ))}
              </div>
            </Block>
          </div>
        </div>
      </div>

      {activeImage !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4 sm:p-8"
          onMouseDown={(e) =>
            e.target === e.currentTarget && setActiveImage(null)
          }
        >
          <button
            onClick={() => setActiveImage(null)}
            aria-label="Close image preview"
            className="absolute right-5 top-5 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
          >
            <X size={24} />
          </button>

          {screenshots.length > 1 && (
            <button
              onClick={() =>
                setActiveImage(
                  (prev) => (prev - 1 + screenshots.length) % screenshots.length
                )
              }
              aria-label="Previous image"
              className="absolute left-3 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 sm:left-8"
            >
              <ChevronLeft size={28} />
            </button>
          )}

          <img
            src={screenshots[activeImage]}
            alt={`${title} screenshot ${activeImage + 1}`}
            className="max-h-[85vh] max-w-full rounded-lg object-contain"
          />

          {screenshots.length > 1 && (
            <button
              onClick={() =>
                setActiveImage(
                  (prev) => (prev + 1) % screenshots.length
                )
              }
              aria-label="Next image"
              className="absolute right-3 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 sm:right-8"
            >
              <ChevronRight size={28} />
            </button>
          )}

          <div className="absolute bottom-5 text-sm text-white/70">
            {activeImage + 1} / {screenshots.length}
          </div>
        </div>
      )}
    </>
  );
}
