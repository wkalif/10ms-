import { useState, type FormEvent } from 'react';
import { Search, GraduationCap, Video, ListChecks, Star } from 'lucide-react';
import { HeroDoodles } from '@/components/Art';

const TAGS = ['SSC 2026', 'HSC 2027', 'IELTS', 'Freelancing', 'Python', 'Graphic Design'];
const STATS = [
  { icon: GraduationCap, value: '2M+', label: 'Learners' },
  { icon: Video, value: '50K+', label: 'Video lessons' },
  { icon: ListChecks, value: '40K+', label: 'Practice quizzes' },
  { icon: Star, value: '4.5', label: 'App rating' },
];

export default function Hero({ onSearch }: { onSearch: (q: string) => void }) {
  const [q, setQ] = useState('');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSearch(q);
  };

  return (
    <section id="top" className="relative overflow-hidden bg-primary pb-16 pt-28 text-white md:pb-24 md:pt-40">
      <HeroDoodles />
      {/* soft bottom scallop onto the light page */}
      <svg className="absolute -bottom-px left-0 h-8 w-full text-background md:h-12" viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 48h1440V16c-120 20-240 20-360 6C960 8 840 0 720 8 600 16 480 34 360 38 240 42 120 30 0 16z" fill="currentColor" />
      </svg>

      <div className="container-x relative flex flex-col items-center text-center">
        <p className="reveal is-visible rounded-full bg-white/15 px-5 py-1.5 text-sm font-extrabold tracking-wide">
          ঘরে বসেই পড়াশোনা — the largest online classroom
        </p>
        <h1 className="reveal is-visible mt-6 max-w-3xl text-4xl leading-[1.08] sm:text-5xl md:text-6xl" style={{ ['--reveal-delay' as string]: '80ms' }}>
          Learn anything, right from home — at your own pace
        </h1>
        <p className="reveal is-visible mt-5 max-w-xl text-base font-semibold text-white/85 md:text-lg" style={{ ['--reveal-delay' as string]: '160ms' }}>
          Live classes from the country&rsquo;s best teachers, unlimited quizzes, recorded lessons and your 24/7 study partner TenTen — everything online.
        </p>

        <form onSubmit={submit} className="reveal is-visible mt-8 flex w-full max-w-xl items-center gap-2 rounded-full bg-white p-2 shadow-[0_8px_24px_rgba(0,0,0,0.18)]" style={{ ['--reveal-delay' as string]: '240ms' }} role="search">
          <label htmlFor="hero-search" className="sr-only">What do you want to learn?</label>
          <Search className="ml-3 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
          <input
            id="hero-search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="What do you want to learn today?"
            className="h-10 w-full min-w-0 bg-transparent text-base font-bold text-foreground placeholder:font-semibold placeholder:text-muted-foreground focus:outline-none"
          />
          <button type="submit" className="btn-primary shrink-0 !px-5 !py-2.5 text-sm">Explore</button>
        </form>

        <div className="reveal is-visible mt-5 flex flex-wrap items-center justify-center gap-2" style={{ ['--reveal-delay' as string]: '320ms' }}>
          <span className="text-sm font-bold text-white/70">Popular:</span>
          {TAGS.map((t) => (
            <button key={t} type="button" onClick={() => onSearch(t)} className="chip">
              {t}
            </button>
          ))}
        </div>

        <dl className="reveal is-visible mt-12 grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4" style={{ ['--reveal-delay' as string]: '400ms' }}>
          {STATS.map((s) => (
            <div key={s.label} className="rounded-2xl bg-white/12 px-4 py-4 backdrop-blur-[2px]">
              <s.icon className="mx-auto h-5 w-5 text-white/80" aria-hidden="true" />
              <dt className="mt-2 font-display text-2xl md:text-3xl">{s.value}</dt>
              <dd className="text-xs font-extrabold uppercase tracking-wider text-white/75">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
