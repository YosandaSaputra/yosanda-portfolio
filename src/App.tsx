import { useEffect, useState, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { CompassNavbar, type NavSectionId } from './components/CompassNavbar';
import { HeroParallax } from './components/HeroParallax';
import { DisciplineWayfinder } from './components/DisciplineWayfinder';
import { AboutSection } from './components/AboutSection';
import { TimelineCapabilities } from './components/TimelineCapabilities';
import { ArchiveCases, type PortfolioTab } from './components/ArchiveCases';
import { TopographicTransition } from './components/TopographicTransition';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { FieldworkCollage } from './components/FieldworkCollage';
import { FieldMapContact } from './components/FieldMapContact';
import { CaseStudyModal } from './components/CaseStudyModal';
import {
  getPortfolioContent,
  type Language,
  type ProjectDiscipline,
} from './data/portfolio';

const LANG_STORAGE_KEY = 'yosanda-portfolio-lang';
const VALID_DISCIPLINES: ProjectDiscipline[] = [
  'all',
  'geospatial',
  'visual',
  'product',
  'video',
  'speaking',
];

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
  const [disciplineFilter, setDisciplineFilter] = useState<ProjectDiscipline>('all');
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

  // Sync URL hash deep links (#work/<project-id> and #portfolio/<discipline>)
  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (hash.startsWith('work/')) {
        const id = hash.slice(5);
        if (content.projects.some((p) => p.id === id)) {
          setSelectedProjectId(id);
        }
        return;
      }
      if (hash.startsWith('portfolio/')) {
        const filter = hash.slice(10) as ProjectDiscipline;
        if (VALID_DISCIPLINES.includes(filter)) {
          setActiveTab('projects');
          setDisciplineFilter(filter);
          window.setTimeout(() => {
            document.getElementById('portfolio')?.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            });
          }, 120);
        }
      }
    };

    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, [content.projects]);

  const handleOpenProject = useCallback((projectId: string) => {
    setSelectedProjectId(projectId);
    try {
      window.history.replaceState(null, '', `#work/${projectId}`);
    } catch {
      // ignore history errors
    }
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProjectId(null);
    if (window.location.hash.startsWith('#work/')) {
      try {
        window.history.replaceState(
          null,
          '',
          `${window.location.pathname}${window.location.search}`
        );
      } catch {
        // ignore history errors
      }
    }
  }, []);

  useEffect(() => {
    let rafId = 0;
    let offsets = { about: Infinity, portfolio: Infinity, contact: Infinity };

    const measureOffsets = () => {
      const aboutEl = document.getElementById('about');
      const portfolioEl = document.getElementById('portfolio');
      const contactEl = document.getElementById('contact');
      offsets = {
        about: aboutEl ? aboutEl.offsetTop : Infinity,
        portfolio: portfolioEl ? portfolioEl.offsetTop : Infinity,
        contact: contactEl ? contactEl.offsetTop : Infinity,
      };
    };

    const updateActive = () => {
      const scrollY = window.scrollY;
      const probeY = scrollY + window.innerHeight * 0.34;

      if (probeY >= offsets.contact) {
        setActiveSection('contact');
      } else if (probeY >= offsets.portfolio - 120) {
        setActiveSection('portfolio');
      } else if (probeY >= offsets.about - 120) {
        setActiveSection('about');
      } else {
        setActiveSection('home');
      }

      setIsLightSurface(scrollY + 80 >= offsets.portfolio - 60);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActive();
      });
    };

    const onResize = () => {
      measureOffsets();
      updateActive();
    };

    measureOffsets();
    updateActive();
    const remeasureTimer = window.setTimeout(() => {
      measureOffsets();
      updateActive();
    }, 600);

    // Automatically re-measure cached section offsets whenever mobile Timeline expands or filters change
    let resizeObs: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObs = new ResizeObserver(() => {
        measureOffsets();
        updateActive();
      });
      resizeObs.observe(document.body);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('load', onResize, { passive: true });
    return () => {
      window.clearTimeout(remeasureTimer);
      resizeObs?.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', onResize);
    };
  }, [lang]);

  const scrollToSection = (id: NavSectionId) => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectArchiveFolder = (tab: PortfolioTab) => {
    setActiveTab(tab);
    scrollToSection('portfolio');
  };

  const handleJumpToDiscipline = (discipline: ProjectDiscipline) => {
    setActiveTab('projects');
    setDisciplineFilter(discipline);
    scrollToSection('portfolio');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B1410] text-[#F4F1EA]">
        <CompassNavbar
          labels={content.ui.nav}
          lang={lang}
          activeSection={activeSection}
          isLightSurface={isLightSurface}
          onNavigate={scrollToSection}
          onChangeLang={setLang}
        />

        <main>
          <HeroParallax
            labels={content.ui.hero}
            onScrollToAbout={() => scrollToSection('about')}
          />

          <DisciplineWayfinder
            labels={content.ui.wayfinder}
            projects={content.projects}
            onSelectDiscipline={handleJumpToDiscipline}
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
            disciplineFilter={disciplineFilter}
            onTabChange={setActiveTab}
            onDisciplineChange={setDisciplineFilter}
            onOpenProject={handleOpenProject}
          />

          <FieldworkCollage
            labels={content.ui.collage}
            photos={content.fieldPhotos}
            onOpenProject={handleOpenProject}
          />

          <FieldMapContact
            labels={content.ui.contact}
            sites={content.fieldSites}
            onOpenProject={handleOpenProject}
          />
        </main>

        <CaseStudyModal
          project={selectedProject}
          labels={content.ui.modal}
          onClose={handleCloseProject}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
