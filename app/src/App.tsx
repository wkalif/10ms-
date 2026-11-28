import { useCallback, useState } from 'react';
import Header from '@/sections/Header';
import Hero from '@/sections/Hero';
import Categories from '@/sections/Categories';
import Courses from '@/sections/Courses';
import Features from '@/sections/Features';
import LiveClass from '@/sections/LiveClass';
import { StatsBand, Testimonials, Faq } from '@/sections/Social';
import AppDownload from '@/sections/AppDownload';
import Footer from '@/sections/Footer';
import EnrollModal from '@/components/EnrollModal';
import { useRevealAll } from '@/hooks/useReveal';

export default function App() {
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('All');
  const [enrollId, setEnrollId] = useState<number | null>(null);
  const rootRef = useRevealAll<HTMLDivElement>();

  const scrollToCourses = useCallback(() => {
    document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const onSearch = useCallback((q: string) => {
    setQuery(q);
    setTab('All');
    scrollToCourses();
  }, [scrollToCourses]);

  const onCategory = useCallback((q: string) => {
    setQuery(q);
    setTab('All');
    scrollToCourses();
  }, [scrollToCourses]);

  return (
    <div ref={rootRef} className="min-h-dvh">
      <Header onEnroll={() => setEnrollId(2)} />
      <main>
        <Hero onSearch={onSearch} />
        <Categories onPick={onCategory} />
        <Courses query={query} tab={tab} setTab={setTab} onEnroll={(id) => setEnrollId(id)} />
        <Features />
        <LiveClass onEnroll={() => setEnrollId(1)} />
        <StatsBand />
        <Testimonials />
        <AppDownload />
        <Faq />
      </main>
      <Footer />
      <EnrollModal courseId={enrollId} onClose={() => setEnrollId(null)} />
    </div>
  );
}
