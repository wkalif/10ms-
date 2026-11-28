import { useMemo } from 'react';
import { Star, Users, PlayCircle, SearchX } from 'lucide-react';
import { Reveal } from '@/hooks/useReveal';
import { CourseArt } from '@/components/Art';
import { COURSES, type Category } from '@/data';

const TABS: ('All' | Category)[] = ['All', 'Academic', 'English', 'Skills & IT', 'Freelancing', 'Jobs'];

export default function Courses({ query, tab, setTab, onEnroll }: { query: string; tab: string; setTab: (t: string) => void; onEnroll: (id: number) => void }) {
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSES.filter((c) => {
      const inTab = tab === 'All' || c.category === tab;
      const inQuery = !q || `${c.title} ${c.subtitle} ${c.category}`.toLowerCase().includes(q);
      return inTab && inQuery;
    });
  }, [query, tab]);

  return (
    <section id="courses" className="scroll-mt-24 bg-white py-14 md:py-20" aria-labelledby="courses-heading">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="courses-heading" className="text-3xl md:text-4xl">Batches &amp; courses students love</h2>
              <p className="mt-2 max-w-lg font-semibold text-muted-foreground">
                {query ? (
                  <>Showing results for <span className="text-primary">&ldquo;{query}&rdquo;</span> — {filtered.length} course{filtered.length === 1 ? '' : 's'} found.</>
                ) : (
                  'Join 30,000+ academic students studying in our online batches right now.'
                )}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Course categories">
            {TABS.map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={`rounded-full px-5 py-2 text-sm font-extrabold transition-all duration-150 ${
                  tab === t ? 'bg-primary text-white shadow-[0_3px_0_0_hsl(357_80%_35%)]' : 'bg-muted text-foreground/70 hover:bg-primary/10 hover:text-primary'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </Reveal>

        {filtered.length === 0 ? (
          <div className="card-flat mt-10 flex flex-col items-center gap-3 p-12 text-center">
            <SearchX className="h-10 w-10 text-muted-foreground" aria-hidden="true" />
            <p className="font-display text-xl">No courses matched that search</p>
            <p className="font-semibold text-muted-foreground">Try a popular topic like IELTS, SSC or Python.</p>
            <button type="button" onClick={() => setTab('All')} className="btn-primary mt-2">Show everything</button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c, i) => {
              const off = Math.round((1 - c.price / c.oldPrice) * 100);
              return (
                <Reveal key={c.id} delay={(i % 3) * 70}>
                  <article className="card-flat group flex h-full flex-col overflow-hidden transition-all duration-150 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(0,0,0,0.10)]">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <div className="h-full w-full transition-transform duration-200 group-hover:scale-[1.03]">
                        <CourseArt art={c.art} />
                      </div>
                      {c.bestseller && (
                        <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-[11px] font-black uppercase tracking-wide text-white">Bestseller</span>
                      )}
                      <span className="absolute right-3 top-3 rounded-full bg-white px-2.5 py-1 text-[11px] font-black text-primary">{off}% off</span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-[11px] font-black uppercase tracking-[0.14em] text-primary">{c.category}</p>
                      <h3 className="mt-1.5 font-display text-lg leading-snug">{c.title}</h3>
                      <p className="mt-1 text-sm font-semibold text-muted-foreground">{c.subtitle}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-extrabold text-muted-foreground">
                        <span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />{c.rating}</span>
                        <span className="inline-flex items-center gap-1"><Users className="h-3.5 w-3.5" aria-hidden="true" />{c.students} students</span>
                        <span className="inline-flex items-center gap-1"><PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />{c.lessons} lessons</span>
                      </div>
                      <div className="mt-4 flex items-end justify-between border-t border-border pt-4">
                        <p>
                          <span className="font-display text-2xl text-primary">৳{c.price.toLocaleString()}</span>
                          <span className="ml-2 text-sm font-bold text-muted-foreground line-through">৳{c.oldPrice.toLocaleString()}</span>
                        </p>
                        <button type="button" onClick={() => onEnroll(c.id)} className="btn-primary !px-5 !py-2 text-sm">
                          Enroll
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
