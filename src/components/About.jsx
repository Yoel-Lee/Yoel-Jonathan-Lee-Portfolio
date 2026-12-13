import Section from "./Section";
import { personal } from "../data/personal";

export default function About() {
  const { paragraphs, facts } = personal.about;
  return (
    <Section id="about" title="About">
      <div className="grid gap-16 lg:grid-cols-[1.3fr_1fr]">
        <div className="max-w-xl space-y-5 text-lg leading-relaxed text-ink/80">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <dl className="divide-y divide-line self-start border-y border-line">
          {facts.map((f) => (
            <div key={f.label} className="grid gap-1 py-4 sm:grid-cols-[110px_1fr] sm:gap-6">
              <dt className="text-sm text-mute">{f.label}</dt>
              <dd className="text-sm">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
