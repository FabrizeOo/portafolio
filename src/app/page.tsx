import { cacheLife } from 'next/cache';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import { Certificates, Skills } from '@/components/Sections';
import Shell from '@/components/Shell';
import Timeline from '@/components/Timeline';

async function getYear() {
  'use cache';
  cacheLife('days');
  return new Date().getFullYear();
}

export default async function Page() {
  const year = await getYear();
  return (
    <Shell>
      <Hero />
      <About />
      <Projects />
      <Timeline />
      <Skills />
      <Certificates />
      <Contact year={year} />
    </Shell>
  );
}
