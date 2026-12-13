import Section from "./Section";
import { experience } from "../data/experience";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="max-w-3xl space-y-14 border-l border-line pl-8">
        {experience.map((item) => (
          <li key={item.id} className="relative">
            <span className="absolute -left-[37.5px] top-2 h-2.5 w-2.5 rounded-full border border-ink bg-paper" aria-hidden="true" />
            <p className="flex items-center gap-2 text-sm text-mute">
              {item.period}
              {item.placeholder && <span className="rounded-full bg-neutral-200 px-2 py-0.5 text-xs text-ink">Sample</span>}
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-tight">{item.position}</h3>
            <p className="text-ink/80">{item.organization}</p>
            {item.description && <p className="mt-3 leading-relaxed text-mute">{item.description}</p>}
            {item.responsibilities?.length > 0 && (
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[15px] text-mute marker:text-neutral-400">
                {item.responsibilities.map((r) => <li key={r}>{r}</li>)}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
