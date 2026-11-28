import { useEffect, useState } from 'react';
import { Radio, ChevronRight } from 'lucide-react';
import { Reveal } from '@/hooks/useReveal';
import { TentenMascot } from '@/components/Art';

const CHAT: { from: 'user' | 'tenten'; text: string }[] = [
  { from: 'user', text: 'TenTen, I don\u2019t understand HSC physics chapter 2, problem 4!' },
  { from: 'tenten', text: 'No worries! That\u2019s a projectile motion problem. Step 1: split the velocity into horizontal & vertical components\u2026' },
  { from: 'tenten', text: 'Want a practice MCQ on this, or the full step-by-step solution?' },
  { from: 'user', text: 'Practice MCQ please!' },
];

function useCountdown() {
  // next live class: tomorrow 9:00 AM local time
  const target = (() => {
    const t = new Date();
    t.setDate(t.getDate() + 1);
    t.setHours(9, 0, 0, 0);
    return t.getTime();
  })();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target - now);
  const h = Math.floor(diff / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  const s = Math.floor((diff % 60_000) / 1000);
  return [h, m, s].map((n) => String(n).padStart(2, '0'));
}

export default function LiveClass({ onEnroll }: { onEnroll: () => void }) {
  const [hh, mm, ss] = useCountdown();
  const [msgCount, setMsgCount] = useState(2);

  useEffect(() => {
    const id = setInterval(() => setMsgCount((c) => (c >= CHAT.length ? 2 : c + 1)), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="live-class" className="scroll-mt-24 bg-white py-14 md:py-20" aria-labelledby="live-heading">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-extrabold text-primary">
            <Radio className="h-4 w-4" aria-hidden="true" /> Super Live Class
          </p>
          <h2 id="live-heading" className="mt-4 text-3xl leading-tight md:text-4xl">
            Learn live, compete on the national ranking
          </h2>
          <p className="mt-4 max-w-lg font-semibold text-muted-foreground">
            Join live classes with university students and alumni, ask questions in real time, and see exactly where you stand against the whole country — while TenTen keeps solving your doubts 24/7.
          </p>

          <p className="mt-8 text-sm font-black uppercase tracking-[0.18em] text-muted-foreground">Next live class starts in</p>
          <div className="mt-2 flex items-center gap-2" aria-live="off">
            {[hh, mm, ss].map((v, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="rounded-2xl bg-primary px-4 py-3 font-display text-3xl text-white tabular-nums">{v}</span>
                {i < 2 && <span className="font-display text-2xl text-primary">:</span>}
              </div>
            ))}
          </div>
          <p className="mt-1.5 text-xs font-extrabold uppercase tracking-wider text-muted-foreground">hours&nbsp;&nbsp;·&nbsp;&nbsp;minutes&nbsp;&nbsp;·&nbsp;&nbsp;seconds</p>

          <button type="button" onClick={onEnroll} className="btn-primary mt-8">
            Book a free live class <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative mx-auto w-full max-w-md">
            <div className="card-flat overflow-hidden p-5 shadow-[0_20px_50px_rgba(0,0,0,0.10)]">
              <div className="flex items-center gap-3 border-b border-border pb-4">
                <TentenMascot className="h-11 w-11 shrink-0" />
                <div>
                  <p className="font-display text-base leading-none">TenTen</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-extrabold text-green-600">
                    <span className="inline-block h-2 w-2 rounded-full bg-green-500" aria-hidden="true" /> Online · replies instantly
                  </p>
                </div>
              </div>
              <div className="flex min-h-[220px] flex-col gap-3 py-4">
                {CHAT.slice(0, msgCount).map((m, i) => (
                  <div key={i} className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm font-semibold ${
                    m.from === 'user' ? 'self-end rounded-br-md bg-primary text-white' : 'self-start rounded-bl-md bg-muted text-foreground'
                  }`}>
                    {m.text}
                  </div>
                ))}
                {msgCount < CHAT.length && (
                  <div className="flex items-center gap-1.5 self-start rounded-2xl rounded-bl-md bg-muted px-4 py-3" aria-label="TenTen is typing">
                    <span className="t-dot inline-block h-2 w-2 rounded-full bg-muted-foreground" />
                    <span className="t-dot inline-block h-2 w-2 rounded-full bg-muted-foreground" />
                    <span className="t-dot inline-block h-2 w-2 rounded-full bg-muted-foreground" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
