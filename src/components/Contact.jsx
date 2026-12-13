import { ArrowUpRight, Mail, Linkedin, Github } from "lucide-react";
import { personal } from "../data/personal";

export default function Contact() {
  const { heading, email, linkedin, github } = personal.contact;
  const rows = [
    email && { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
    linkedin && { icon: Linkedin, label: "LinkedIn", value: linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: linkedin },
    github && { icon: Github, label: "GitHub", value: github.replace(/^https?:\/\/(www\.)?/, ""), href: github },
  ].filter(Boolean);

  return (
    <section id="contact" className="scroll-mt-16 border-t border-line py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight md:text-5xl">{heading}</h2>
          {email && (
            <a href={`mailto:${email}`} className="btn btn-primary mt-10">Send an Email</a>
          )}
        </div>
        <ul className="divide-y divide-line self-end border-y border-line">
          {rows.map(({ icon: Icon, label, value, href }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group flex items-center gap-4 py-5"
              >
                <Icon size={18} className="text-mute" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-mute">{label}</span>
                  <span className="block truncate">{value}</span>
                </span>
                <ArrowUpRight size={18} className="text-mute transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
