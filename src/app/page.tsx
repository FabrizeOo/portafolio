import About from '@/components/About';
import Contact from '@/components/Contact';
import Hero from '@/components/Hero';
import ProjectsReel from '@/components/ProjectsReel';
import { Education, MoreProjects, Stack } from '@/components/Sections';
import Shell from '@/components/Shell';
import Timeline from '@/components/Timeline';
import { getGithubStats } from '@/lib/github';

export default async function Page() {
  const stats = await getGithubStats();
  return (
    <Shell>
      <Hero stats={stats} />
      <About />
      <Timeline />
      <ProjectsReel />
      <MoreProjects />
      <Stack stats={stats} />
      <Education />
      <Contact year={stats.year} />
    </Shell>
  );
}
