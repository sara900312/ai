import { LanguageProvider } from '@/contexts/LanguageContext';
import { LanguageToggle } from '@/components/LanguageToggle';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Experience } from '@/components/Experience';
import { Skills } from '@/components/Skills';
import { Achievements } from '@/components/Achievements';
import { Creative } from '@/components/Creative';
import { Education } from '@/components/Education';
import { Contact } from '@/components/Contact';

const Index = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <LanguageToggle />
        <Navigation />
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Achievements />
        <Creative />
        <Education />
        <Contact />
      </div>
    </LanguageProvider>
  );
};

export default Index;