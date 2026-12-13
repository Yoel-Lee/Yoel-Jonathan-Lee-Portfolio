import { Mail, Linkedin, Github } from "lucide-react";
import { personal } from "../data/personal";

export default function Footer() {
  const { email, linkedin, github } = personal.contact;
  const socials = [
    email && { icon: Mail, label: "Email", href: `mailto:${email}` },
    linkedin && { icon: Linkedin, label: "LinkedIn", href: linkedin },
    github && { icon: Github, label: "GitHub", href: github },
  ].filter(Boolean);

  return (
    <footer className="border-t border-line py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold tracking-tight">{personal.name}</p>
          <p className="mt-1 text-sm text-mute">&copy; {new Date().getFullYear()} {personal.name}. All rights reserved.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {personal.nav.map((n) => (
              <li key={n.id}><a href={`#${n.id}`} className="text-sm text-mute hover:text-ink">{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <ul className="flex gap-4">
          {socials.map(({ icon: Icon, label, href }) => (
            <li key={label}>
              <a href={href} aria-label={label} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="text-mute hover:text-ink">
                <Icon size={18} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
