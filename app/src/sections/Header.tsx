import { useEffect, useState } from 'react';
import { Menu, X, Play } from 'lucide-react';

const NAV = [
  { label: 'Courses', href: '#courses' },
  { label: 'Live Class', href: '#live-class' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'App', href: '#app' },
  { label: 'FAQ', href: '#faq' },
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="TenMinute School home">
      <span className={`flex h-10 w-10 items-center justify-center rounded-2xl text-white ${light ? 'bg-white/20' : 'bg-primary shadow-[0_3px_0_0_hsl(357_80%_35%)]'}`}>
        <Play className="h-5 w-5 fill-current" aria-hidden="true" />
      </span>
      <span className={`font-display text-xl leading-none ${light ? 'text-white' : 'text-foreground'}`}>
        TenMinute
        <span className={`block text-[11px] font-sans font-extrabold tracking-[0.22em] ${light ? 'text-white/80' : 'text-primary'}`}>SCHOOL</span>
      </span>
    </a>
  );
}

export default function Header({ onEnroll }: { onEnroll: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${scrolled || open ? 'bg-white/95 shadow-[0_2px_12px_rgba(0,0,0,0.08)] backdrop-blur' : 'bg-transparent'}`}>
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        <Logo light={!scrolled && !open} />
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className={`u-link text-[15px] ${scrolled ? '' : 'text-white/90 hover:text-white'}`}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a href="#courses" className={`u-link text-[15px] font-bold ${scrolled ? '' : 'text-white/90 hover:text-white'}`}>Log in</a>
          <button type="button" onClick={onEnroll} className="btn-primary !px-5 !py-2.5 text-sm">Enroll Now</button>
        </div>
        <button
          type="button"
          className={`flex h-11 w-11 items-center justify-center rounded-xl lg:hidden ${scrolled || open ? 'text-foreground' : 'text-white'}`}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* mobile menu */}
      {open && (
        <div className="fixed inset-0 top-16 z-40 bg-white lg:hidden">
          <nav className="container-x flex flex-col gap-1 pt-6" aria-label="Mobile">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-4 text-lg font-extrabold text-foreground hover:bg-red-50"
              >
                {n.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => { setOpen(false); onEnroll(); }}
              className="btn-primary mt-4 w-full"
            >
              Enroll Now
            </button>
            <p className="mt-6 text-center text-sm font-bold text-muted-foreground">ঘরে বসেই পড়াশোনা — learn from home</p>
          </nav>
        </div>
      )}
    </header>
  );
}
