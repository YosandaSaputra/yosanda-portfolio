import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CompassNavbar, type NavSectionId } from './components/CompassNavbar';
import { HeroParallax } from './components/HeroParallax';
import { AboutSection } from './components/AboutSection';
import { TimelineCapabilities } from './components/TimelineCapabilities';
import { ArchiveCases, type PortfolioTab } from './components/ArchiveCases';
import { TopographicTransition } from './components/TopographicTransition';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { FieldworkCollage } from './components/FieldworkCollage';
import { FieldMapContact } from './components/FieldMapContact';
import { CaseStudyModal } from './components/CaseStudyModal';
import { getPortfolioContent, type Language } from './data/portfolio';

const LANG_STORAGE_KEY = 'yosanda-portfolio-lang';

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'id' || saved === 'en') return saved;
    } catch {
      // ignore storage errors
    }
    return 'en';
  });

  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [isLightSurface, setIsLightSurface] = useState(false);
  const [activeTab, setActiveTab] = useState<PortfolioTab>('projects');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const content = getPortfolioContent(lang);
  const selectedProject = selectedProjectId
    ? content.projects.find((p) => p.id === selectedProjectId) ?? null
    : null;

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      const probeY = window.scrollY + window.innerHeight * 0.34;
      const aboutEl = document.getElementById('about');
      const portfolioEl = document.getElementById('portfolio');
      const contactEl = document.getElementById('contact');

      const aboutTop = aboutEl ? aboutEl.offsetTop : Infinity;
      const portfolioTop = portfolioEl ? portfolioEl.offsetTop : Infinity;
      const contactTop = contactEl ? contactEl.offsetTop : Infinity;

      if (probeY >= contactTop) {
        setActiveSection('contact');
      } else if (probeY >= portfolioTop - 120) {
        setActiveSection('portfolio');
      } else if (probeY >= aboutTop - 120) {
        setActiveSection('about');
      } else {
        setActiveSection('home');
      }

      setIsLightSurface(window.scrollY + 80 >= portfolioTop - 60);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActive();
      });
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scrollToSection = (id: NavSectionId) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectArchiveFolder = (tab: PortfolioTab) => {
    setActiveTab(tab);
    scrollToSection('portfolio');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B1410] text-[#F4F1EA]">
        <CompassNavbar
          activeSection={activeSection}
          isLightSurface={isLightSurface}
          lang={lang}
          labels={content.ui.nav}
          onNavigate={scrollToSection}
          onChangeLang={setLang}
        />

        <main>
          <HeroParallax
            labels={content.ui.hero}
            onScrollToAbout={() => scrollToSection('about')}
          />

          <AboutSection
            labels={content.ui.about}
            onExplorePortfolio={() => scrollToSection('portfolio')}
          />

          <TimelineCapabilities
            labels={content.ui.timeline}
            education={content.education}
            experiences={content.experiences}
            capabilities={content.capabilities}
          />

          <ArchiveCases
            labels={content.ui.archive}
            projects={content.projects}
            credentials={content.credentials}
            onSelectTab={handleSelectArchiveFolder}
          />

          <TopographicTransition marqueeText={content.ui.transition.marquee} />

          <PortfolioShowcase
            labels={content.ui.portfolio}
            projects={content.projects}
            credentials={content.credentials}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onOpenProject={setSelectedProjectId}
          />

          <FieldworkCollage
            labels={content.ui.collage}
            photos={content.fieldPhotos}
          />

          <FieldMapContact
            labels={content.ui.contact}
            sites={content.fieldSites}
            onOpenProject={setSelectedProjectId}
          />
        </main>

        <CaseStudyModal
          project={selectedProject}
          labels={content.ui.modal}
          onClose={() => setSelectedProjectId(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
