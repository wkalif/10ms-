import { ArrowRight, School, Cpu, Languages, DoorOpen, Briefcase, MoonStar } from 'lucide-react';
import { Reveal } from '@/hooks/useReveal';
import { CATEGORIES } from '@/data';

const ICONS: Record<string, typeof School> = {
  academic: School,
  skills: Cpu,
  english: Languages,
  admission: DoorOpen,
  jobs: Briefcase,
  islamic: MoonStar,
};

export default function Categories({ onPick }: { onPick: (label: string) => void }) {
  return (
    <section className="container-x py-14 md:py-20" aria-labelledby="cat-heading">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="cat-heading" className="text-3xl md:text-4xl">Browse by goal</h2>
            <p className="mt-2 max-w-md font-semibold text-muted-foreground">From class 6 boards to BCS exams — pick a track and start today.</p>
          </div>
        </div>
      </Reveal>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {CATEGORIES.map((c, i) => {
          const Icon = ICONS[c.art] ?? School;
          return (
            <Reveal key={c.label} delay={i * 60}>
              <button
                type="button"
                onClick={() => onPick(c.label.split(' ')[0])}
                className="card-flat group flex w-full flex-col items-start gap-3 p-5 text-left transition-all duration-150 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_10px_24px_rgba(227,6,19,0.10)]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-150 group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-base leading-tight">{c.label}</span>
                  <span className="mt-0.5 block text-xs font-extrabold text-muted-foreground">{c.bn} · {c.count}</span>
                </span>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-extrabold text-primary">
                  Explore <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </button>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
