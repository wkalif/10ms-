import { Star, Download, WifiOff, MessageCircleQuestion, MonitorPlay } from 'lucide-react';
import { Reveal } from '@/hooks/useReveal';

const PERKS = [
  { icon: MonitorPlay, text: 'Interactive live classes, unlimited quizzes, MCQ bank, recorded lessons & more' },
  { icon: MessageCircleQuestion, text: 'SuperSolve answers your doubts 24 hours a day, 7 days a week' },
  { icon: WifiOff, text: 'Download lessons & notes — keep learning even without internet' },
];

export default function AppDownload() {
  return (
    <section id="app" className="scroll-mt-24 py-14 md:py-20" aria-labelledby="app-heading">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <h2 id="app-heading" className="text-3xl leading-tight md:text-4xl">Download the app, start learning today</h2>
          <ul className="mt-6 space-y-4">
            {PERKS.map((p) => (
              <li key={p.text} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <p.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="pt-1.5 font-semibold text-foreground/90">{p.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="https://play.google.com/store/search?q=10%20minute%20school&c=apps"
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              <Download className="h-5 w-5" aria-hidden="true" /> Get it on Google Play
            </a>
            <p className="flex items-center gap-2 font-extrabold text-foreground/80">
              <span className="flex items-center gap-0.5 text-amber-500" aria-hidden="true">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </span>
              4.5+ rated by ~300,000 students
            </p>
          </div>
        </Reveal>

        {/* phone mockup, code-drawn */}
        <Reveal delay={120}>
          <div className="mx-auto w-full max-w-[280px]" aria-hidden="true">
            <div className="rounded-[2.4rem] border-[10px] border-foreground bg-background shadow-[0_24px_60px_rgba(0,0,0,0.18)]">
              <div className="flex items-center justify-between rounded-t-[1.8rem] bg-primary px-5 pb-6 pt-4 text-white">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-white/70">Good evening</p>
                  <p className="font-display text-lg leading-tight">Rafi, ready for class?</p>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-xs font-black">R</span>
              </div>
              <div className="space-y-2.5 px-4 pb-6 pt-4">
                <div className="card-flat flex items-center gap-3 p-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary"><MonitorPlay className="h-4 w-4" /></span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-black">HSC 2027 Physics — Live</p>
                    <p className="text-[10px] font-bold text-muted-foreground">Today · 9:00 PM</p>
                  </div>
                </div>
                <div className="card-flat flex items-center gap-3 p-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600"><MessageCircleQuestion className="h-4 w-4" /></span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-black">TenTen solved 3 doubts</p>
                    <p className="text-[10px] font-bold text-muted-foreground">while you were away</p>
                  </div>
                </div>
                <div className="card-flat p-3">
                  <div className="flex items-center justify-between text-[10px] font-black"><span>Weekly goal</span><span className="text-primary">70%</span></div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted"><div className="h-full w-[70%] rounded-full bg-primary" /></div>
                </div>
                <div className="card-flat flex items-center gap-3 p-3 opacity-80">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-600/10 text-green-700"><WifiOff className="h-4 w-4" /></span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-black">12 lessons downloaded</p>
                    <p className="text-[10px] font-bold text-muted-foreground">watch offline anytime</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
