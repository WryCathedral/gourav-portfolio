import Hero from '@/components/Hero';
import Roadmap from '@/components/Roadmap';
import NekoRun from '@/components/NekoRun';
import CodePlayground from '@/components/CodePlayground';
import Publications from '@/components/Publications';
import Certifications from '@/components/Certifications';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      <Hero />
      <Roadmap />
      <NekoRun />
      <CodePlayground />
      <Publications />
      <Certifications />
      <Projects />
      <Skills />
      <Contact />
    </div>
  );
}
