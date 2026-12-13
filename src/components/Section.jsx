export default function Section({ id, title, intro, children }) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
          {intro && <p className="mt-4 leading-relaxed text-mute">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
