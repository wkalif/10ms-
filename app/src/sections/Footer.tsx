import { Facebook, Youtube, Instagram, Linkedin, MapPin, Mail, Phone } from 'lucide-react';
import { Logo } from './Header';

const COLS = [
  {
    title: 'Courses',
    links: [
      { label: 'Academic Batches', href: '#courses' },
      { label: 'Skills & IT', href: '#courses' },
      { label: 'English', href: '#courses' },
      { label: 'BCS & Jobs', href: '#courses' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Live Classes', href: '#live-class' },
      { label: 'Why TenMinute', href: '#why-us' },
      { label: 'Mobile App', href: '#app' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
];

const SOCIALS = [
  { icon: Facebook, href: 'https://www.facebook.com/10minuteschool', label: 'Facebook' },
  { icon: Youtube, href: 'https://www.youtube.com/@10MinuteSchool', label: 'YouTube' },
  { icon: Instagram, href: 'https://www.instagram.com/10minuteschool/', label: 'Instagram' },
  { icon: Linkedin, href: 'https://www.linkedin.com/company/10ms/', label: 'LinkedIn' },
];

export default function Footer() {
  return (
    <footer className="bg-foreground text-white/80">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm font-semibold">
            The largest online classroom — making quality education reachable for every student, everywhere.
          </p>
          <div className="mt-5 flex gap-2">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors duration-150 hover:bg-primary"
              >
                <s.icon className="h-5 w-5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        {COLS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="text-sm font-black uppercase tracking-[0.18em] text-white">{col.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm font-bold text-white/70 transition-colors duration-150 hover:text-white">{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <h3 className="text-sm font-black uppercase tracking-[0.18em] text-white">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm font-bold">
            <li className="flex items-center gap-2.5"><MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />Dhaka, Bangladesh</li>
            <li><a href="mailto:support@10minuteschool.com" className="flex items-center gap-2.5 transition-colors hover:text-white"><Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />support@10minuteschool.com</a></li>
            <li className="flex items-center gap-2.5"><Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />16910 (9 AM – 11 PM)</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-center text-xs font-bold text-white/50 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} TenMinute School — a fan-made demo tribute. Not affiliated with 10 Minute School.</p>
          <p>Built with care · ঘরে বসেই পড়াশোনা</p>
        </div>
      </div>
    </footer>
  );
}
