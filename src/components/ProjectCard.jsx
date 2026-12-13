import { ArrowUpRight } from "lucide-react";
import Media from "./Media";

export default function ProjectCard({ project, onOpen }) {
  const { title, category, shortDescription, thumbnail, technologies = [], year, placeholder } = project;
  return (
    <article className="group">
      <button type="button" onClick={onOpen} className="block w-full text-left" aria-label={`View details: ${title}`}>
        <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-white transition-colors duration-300 group-hover:border-ink/40">
          <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
            <Media src={thumbnail} alt={`${title} thumbnail`} label="Thumbnail placeholder" />
          </div>
        </div>
        <div className="mt-5 flex items-center gap-2 text-sm text-mute">
          <span>{category}</span>
          {year && <span>{year}</span>}
          {placeholder && <span className="rounded-full bg-neutral-200 px-2 py-0.5 text-xs text-ink">Sample</span>}
        </div>
        <h3 className="mt-2 text-xl font-semibold tracking-tight">{title}</h3>
        <p className="mt-2 max-w-md leading-relaxed text-mute">{shortDescription}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {technologies.map((t) => (
            <li key={t} className="chip">{t}</li>
          ))}
        </ul>
        <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium">
          View Details
          <ArrowUpRight size={16} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </button>
    </article>
  );
}
