import { personal } from "../data/personal";

// Three layers of a business solution, connected: the visual idea behind the portfolio.
function Diagram() {
 const rows = [
  { y: 10, label: "Business Process", note: "Understand how a business operates" },
  { y: 110, label: "Data Management", note: "Organize and manage business information" },
  { y: 210, label: "Digital Solutions", note: "Build systems to support business operations" },
];
  return (
    <svg
      viewBox="0 0 340 290"
      className="w-full max-w-sm"
      role="img"
      aria-label="Diagram: a business process feeds organized data, which powers an application."
    >
      <path d="M170 70 V110 M170 170 V210" className="flow" stroke="#0A0A0A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {rows.map((r, i) => (
        <g key={r.label} transform={`translate(${i === 1 ? 0 : i === 0 ? 0 : 0}, 0)`}>
          <rect x="10" y={r.y} width="320" height="60" rx="14" fill="#fff" stroke="#E7E5E4" />
          <circle cx="38" cy={r.y + 30} r="4.5" fill="#0A0A0A" />
          <text x="56" y={r.y + 28} className="fill-ink" fontSize="14" fontWeight="500">
            {r.label}
          </text>
          <text x="56" y={r.y + 46} className="fill-mute" fontSize="12">
            {r.note}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function Hero() {
  const { hero, name, tagline } = personal;
  const delay = (ms) => ({ animationDelay: `${ms}ms` });
  return (
    <section id="home" className="scroll-mt-16 pb-24 pt-36 md:pb-32 md:pt-48">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <p className="rise text-sm text-mute" style={delay(0)}>
            {name}, {tagline}
          </p>
          <h1
            className="rise mt-6 max-w-3xl text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
            style={delay(80)}
          >
            {hero.headline}
          </h1>
          <p className="rise mt-8 max-w-xl text-lg leading-relaxed text-mute" style={delay(160)}>
            {hero.description}
          </p>
          <div className="rise mt-10 flex flex-wrap gap-3" style={delay(240)}>
            <a href="#projects" className="btn btn-primary">{hero.primaryCta}</a>
            <a href="#contact" className="btn btn-secondary">{hero.secondaryCta}</a>
          </div>
        </div>
        <div className="rise flex justify-center lg:justify-end" style={delay(320)}>
          <Diagram />
        </div>
      </div>
    </section>
  );
}
