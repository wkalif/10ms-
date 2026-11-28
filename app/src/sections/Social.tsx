import { useState } from 'react';
import { Star, Quote, ChevronDown } from 'lucide-react';
import { Reveal } from '@/hooks/useReveal';
import { TESTIMONIALS, FAQS } from '@/data';

export function StatsBand() {
  const stats = [
    { value: '30,000+', label: 'Students in academic batches right now' },
    { value: '1,500+', label: 'Live classes every single week' },
    { value: '64 districts', label: 'Learners joining from everywhere' },
  ];
  return (
    <section className="bg-primary py-12 text-white md:py-16" aria-label="Platform numbers">
      <div className="container-x grid gap-8 text-center sm:grid-cols-3">
        {stats.map((s, i) => (
          <Reveal key={s.value} delay={i * 80}>
            <p className="font-display text-4xl md:text-5xl">{s.value}</p>
            <p className="mx-auto mt-1 max-w-[220px] text-sm font-bold text-white/80">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="bg-white py-14 md:py-20" aria-labelledby="testi-heading">
      <div className="container-x">
        <Reveal className="text-center">
          <h2 id="testi-heading" className="text-3xl md:text-4xl">Learners who made it happen</h2>
          <p className="mx-auto mt-2 max-w-md font-semibold text-muted-foreground">Real results from real classrooms — online and offline.</p>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <figure className="card-flat flex h-full flex-col p-6 transition-all duration-150 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(0,0,0,0.10)]">
                <Quote className="h-7 w-7 text-primary/30" aria-hidden="true" />
                <blockquote className="mt-3 flex-1 font-semibold text-foreground/90">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <div>
                    <p className="font-display">{t.name}</p>
                    <p className="text-xs font-extrabold text-muted-foreground">{t.role}</p>
                  </div>
                  <span className="flex gap-0.5 text-amber-400" aria-label={`${t.stars} out of 5 stars`}>
                    {[...Array(t.stars)].map((_, j) => <Star key={j} className="h-4 w-4 fill-current" aria-hidden="true" />)}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <section id="faq" className="scroll-mt-24 py-14 md:py-20" aria-labelledby="faq-heading">
      <div className="container-x max-w-3xl">
        <Reveal className="text-center">
          <h2 id="faq-heading" className="text-3xl md:text-4xl">Questions? We&rsquo;ve got answers</h2>
        </Reveal>
        <div className="mt-8 space-y-3">
          {FAQS.map((f, i) => {
            const open = openIdx === i;
            return (
              <Reveal key={f.q} delay={i * 50}>
                <div className={`card-flat overflow-hidden transition-colors duration-150 ${open ? 'border-primary/40' : ''}`}>
                  <button
                    type="button"
                    onClick={() => setOpenIdx(open ? null : i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-lg">{f.q}</span>
                    <ChevronDown className={`h-5 w-5 shrink-0 text-primary transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>
                  <div className={`grid transition-all duration-200 ease-out ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 font-semibold text-muted-foreground">{f.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
