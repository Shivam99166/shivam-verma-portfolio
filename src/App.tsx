import React, { useState, Suspense, lazy } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { AchievementsSection } from './sections/AchievementsSection';
import { EducationSection } from './sections/EducationSection';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './components/Footer';
import { Project } from './types/project';

// Lazy-load the heavy Case Study Dialog modal so initial homepage bundle is lean and fast
const ProjectCaseStudyModal = lazy(() =>
  import('./components/ProjectCaseStudyModal').then((module) => ({
    default: module.ProjectCaseStudyModal,
  }))
);

export const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleSelectCaseStudy = (project: Project) => {
    setSelectedProject(project);
  };

  const handleCloseCaseStudy = () => {
    setSelectedProject(null);
  };

  return (
    <div className="min-h-screen bg-[#101114] text-[#F5F5F5] font-sans antialiased flex flex-col selection:bg-[#93B4FF]/20 selection:text-[#93B4FF]">
      {/* Skip to Content for WCAG 2.2 AA Keyboard Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#93B4FF] focus:text-[#101114] focus:font-bold focus:rounded-lg focus:shadow-lg focus:outline-none"
      >
        Skip to main content
      </a>

      {/* 1. Responsive Navbar with Anchor Navigation and Mobile Menu */}
      <Navbar />

      {/* Main Content Sections */}
      <main id="main-content" className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 lg:px-12 focus:outline-none">
        {/* 2. Hero Section */}
        <HeroSection />

        {/* 3. About Section */}
        <AboutSection />

        {/* 4. Technical Skills Section */}
        <SkillsSection />

        {/* 5. Featured Projects Section */}
        <ProjectsSection onSelectCaseStudy={handleSelectCaseStudy} />

        {/* 6. Internship & Experience Section */}
        <ExperienceSection />

        {/* 7. Achievements & Extracurriculars Section */}
        <AchievementsSection />

        {/* 8. Education Section */}
        <EducationSection />

        {/* 9. Contact Section */}
        <ContactSection />
      </main>

      {/* 10. Footer */}
      <Footer />

      {/* Technical Case Study Modal (Lazy Loaded on Demand) */}
      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectCaseStudyModal
            project={selectedProject}
            onClose={handleCloseCaseStudy}
          />
        </Suspense>
      )}
    </div>
  );
};

export default App;
