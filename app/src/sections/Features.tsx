import { Reveal } from '@/hooks/useReveal';
import { FeatureIcon } from '@/components/Art';
import { FEATURES } from '@/data';

export default function Features() {
  return (
    <section id="why-us" className="scroll-mt-24 py-14 md:py-20" aria-labelledby="why-heading">
      <div className="container-x">
        <Reveal className="text-center">
          <h2 id="why-heading" className="text-3xl md:text-4xl">What every online batch gives you</h2>
          <p className="mx-auto mt-2 max-w-xl font-semibold text-muted-foreground">Not just lectures — a complete study system designed to keep you ahead of the exam.</p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 80}>
              <div className="card-flat flex h-full gap-4 p-6 transition-all duration-150 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_10px_24px_rgba(227,6,19,0.10)]">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <FeatureIcon art={f.art} className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-lg leading-snug">{f.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
