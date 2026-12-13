import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { personal } from "../data/personal";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    personal.nav.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const linkClass = (id) =>
    `text-sm transition-colors ${active === id ? "text-ink" : "text-mute hover:text-ink"}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || open ? "border-b border-line bg-paper/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6" aria-label="Main">
        <a href="#home" className="text-base font-semibold tracking-tight">
          {personal.logo}
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {personal.nav.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className={linkClass(n.id)} aria-current={active === n.id ? "true" : undefined}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href="#contact" className="btn btn-primary hidden !py-2 md:inline-flex">
            Contact
          </a>
          <button
            type="button"
            className="rounded-md p-2 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="border-t border-line px-6 pb-6 pt-2 md:hidden">
          {personal.nav.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block py-3 text-base text-ink">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
