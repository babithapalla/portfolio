import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsEducationSection } from './components/ProjectsEducationSection';
import { ContactSection } from './components/ContactSection';
import { ResumeModal } from './components/ResumeModal';
import { FloatingMarginDoodles, SketchDivider } from './components/SketchDecorations';
import { AmbientBlobs, FloatingBackToTop, KineticMarquee } from './components/MotionGraphics';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="sketch-paper-bg relative min-h-screen overflow-x-clip">
        <div aria-hidden="true" className="paper-grain" />
        <AmbientBlobs />
        <FloatingMarginDoodles />

        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main className="relative z-10">
          <HeroSection onOpenResumePreview={() => setResumeOpen(true)} />

          <KineticMarquee />

          <AboutSection />

          <SketchDivider variant="pencil" flip />
          <SkillsSection />

          <SketchDivider variant="sparkles" />
          <ExperienceSection />

          <SketchDivider variant="plane" flip />
          <ProjectsEducationSection />

          <SketchDivider variant="pencil" />
          <ContactSection onOpenResumePreview={() => setResumeOpen(true)} />
        </main>

        <FloatingBackToTop />
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;
