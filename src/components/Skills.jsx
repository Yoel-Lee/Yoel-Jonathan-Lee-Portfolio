import Section from "./Section";
import { skillCategories } from "../data/skills";

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="divide-y divide-line border-y border-line">
        {skillCategories.map((c) => (
          <div key={c.title} className="grid gap-4 py-6 md:grid-cols-[280px_1fr] md:gap-10">
            <dt className="font-medium">{c.title}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {c.skills.map((s) => <li key={s} className="chip">{s}</li>)}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
