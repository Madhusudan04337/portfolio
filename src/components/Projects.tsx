import { useEffect, useRef, useState, type CSSProperties } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github, ArrowUpRight, Layers, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { showcaseData, type ProjectItem } from '../data';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

const MAX_VISIBILITY = 3;

function preloadImage(src?: string) {
  if (!src) return;
  const img = new Image();
  img.src = src;
}

interface ProjectsProps {
  onSelectProject?: (slug: string) => void;
}

function ProjectParticleField({
  primary,
  secondary,
}: {
  primary: string;
  secondary: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid slice"
    >
      <circle cx="46" cy="54" r="3" fill={primary} fillOpacity="0.28" />
      <circle cx="348" cy="64" r="4" fill={secondary} fillOpacity="0.24" />
      <circle cx="88" cy="342" r="3.5" fill={primary} fillOpacity="0.24" />
      <circle cx="328" cy="336" r="2.5" fill={primary} fillOpacity="0.3" />
      <circle cx="24" cy="212" r="2" fill={secondary} fillOpacity="0.26" />
      <circle cx="374" cy="196" r="2.5" fill={primary} fillOpacity="0.26" />

      <circle cx="316" cy="96" r="10" fill="none" stroke={primary} strokeOpacity="0.22" strokeWidth="1.25" />
      <circle cx="62" cy="284" r="12" fill="none" stroke={secondary} strokeOpacity="0.2" strokeWidth="1.25" />
      <circle cx="352" cy="272" r="7" fill="none" stroke={primary} strokeOpacity="0.2" strokeWidth="1.25" />

      <path
        d="M72 96 L75 103 L82 106 L75 109 L72 116 L69 109 L62 106 L69 103 Z"
        fill={primary}
        fillOpacity="0.25"
        className="proj-particle-float"
      />
      <path
        d="M326 178 L328 183 L333 185 L328 187 L326 192 L324 187 L319 185 L324 183 Z"
        fill={secondary}
        fillOpacity="0.24"
      />
      <path
        d="M118 38 L120 42 L124 44 L120 46 L118 50 L116 46 L112 44 L116 42 Z"
        fill={primary}
        fillOpacity="0.22"
      />
    </svg>
  );
}

function MobileProjectShortCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (slug: string) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <a
      href={`/projects/${project.slug}`}
      onClick={(e) => {
        e.preventDefault();
        onSelect(project.slug);
      }}
      className="mobile-project-card"
    >
      <div className="mobile-project-card-media">
        {project.rightPanel.visualAsset && !imgFailed ? (
          <img
            src={project.rightPanel.visualAsset}
            alt={`${project.leftPanel.header} preview`}
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="async"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-zinc-100 text-zinc-500">
            <Layers className="w-7 h-7 mb-2" style={{ color: project.theme.accent }} />
            <span className="text-xs font-semibold text-zinc-900">{project.leftPanel.header}</span>
          </div>
        )}
      </div>
      <div className="mobile-project-card-body">
        <h3 className="mobile-project-card-title">{project.leftPanel.header}</h3>
        <p className="mobile-project-card-desc">{project.leftPanel.body}</p>
        <div className="mobile-project-card-footer" style={{ color: project.theme.accent }}>
          <span>View project</span>
          <ArrowUpRight className="w-4 h-4 shrink-0" />
        </div>
      </div>
    </a>
  );
}

function DesktopProject3DCard({
  project,
  index,
  total,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  total: number;
  onSelect: (slug: string) => void;
}) {
  const stageStyle = {
    '--proj-particle-1': project.theme.particlePrimary,
    '--proj-particle-2': project.theme.particleSecondary,
  } as CSSProperties;

  return (
    <div className="proj-3d-card">
      <div className="proj-3d-card-inner grid grid-cols-2 h-full">
        {/* Left Visual Stage with project-matched ambient particle backdrop */}
        <div
          className="proj-particle-stage relative h-full w-full p-4 lg:p-5 flex items-center justify-center overflow-hidden min-h-0"
          style={stageStyle}
        >
          <ProjectParticleField
            primary={project.theme.particlePrimary}
            secondary={project.theme.particleSecondary}
          />
          {project.rightPanel.visualAsset ? (
            <img
              src={project.rightPanel.visualAsset}
              alt={`${project.leftPanel.header} preview`}
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="relative z-10 max-w-full max-h-full w-auto h-auto object-contain rounded-xl shadow-md"
            />
          ) : (
            <div className="relative z-10 w-full h-full flex flex-col items-center justify-center p-6 text-center">
              <Layers className="w-9 h-9 mb-3" style={{ color: project.theme.accent }} />
              <p className="font-display font-bold text-lg text-zinc-900">{project.leftPanel.header}</p>
            </div>
          )}
        </div>

        {/* Right Content Column */}
        <div className="p-6 lg:p-8 flex flex-col justify-between h-full text-left min-h-0">
          <div className="flex items-center justify-between gap-2 mb-3 text-xs font-mono text-zinc-500 tabular-nums">
            <span
              className="font-sans font-semibold truncate"
              style={{ color: project.theme.accent }}
            >
              {project.leftPanel.role ?? 'Featured Project'}
            </span>
            <span className="shrink-0">
              <span className="text-zinc-900 font-semibold">{String(index + 1).padStart(2, '0')}</span>
              {' / '}
              {String(total).padStart(2, '0')}
            </span>
          </div>

          <div className="flex-1 flex flex-col justify-center space-y-3 min-h-0">
            <h3 className="text-lg lg:text-2xl font-display font-bold text-zinc-900 leading-snug tracking-tight">
              {project.leftPanel.header}
            </h3>

            <p className="text-zinc-600 text-xs lg:text-sm leading-relaxed line-clamp-3">
              {project.leftPanel.body}
            </p>

            <ul className="space-y-1.5 pt-0.5">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-xs text-zinc-800">
                  <CheckCircle2
                    className="w-3.5 h-3.5 shrink-0 mt-0.5"
                    style={{ color: project.theme.accent }}
                  />
                  <span className="line-clamp-1">{feature}</span>
                </li>
              ))}
            </ul>

            {project.technologies?.length > 0 && (
              <p className="pt-1 text-[11px] font-mono text-zinc-500 truncate">
                {project.technologies.join(' · ')}
              </p>
            )}
          </div>

          <div className="pt-4 mt-3 border-t border-zinc-200/80 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.leftPanel.header} source`}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400 hover:bg-zinc-50 text-xs font-medium transition-colors whitespace-nowrap"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span className="hidden lg:inline">Source</span>
                </a>
              )}
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-white px-4 py-2 rounded-full text-xs font-medium transition-opacity shadow-sm whitespace-nowrap hover:opacity-90"
                style={{ backgroundColor: project.theme.accent }}
              >
                <span>{project.leftPanel.buttonText}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <a
              href={`/projects/${project.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onSelect(project.slug);
              }}
              className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 hover:text-zinc-900 transition-colors whitespace-nowrap"
            >
              <span>Details</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export const Projects = ({ onSelectProject }: ProjectsProps) => {
  const count = showcaseData.length;
  const [active, setActive] = useState(() => Math.min(2, count - 1));
  const [mobileSlideIndex, setMobileSlideIndex] = useState(0);
  const mobileRunwayRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const activeTheme = showcaseData[active]?.theme ?? showcaseData[0].theme;
  const mobileActiveTheme =
    showcaseData[mobileSlideIndex]?.theme ?? showcaseData[0].theme;

  useEffect(() => {
    showcaseData.forEach((item) => {
      preloadImage(item.rightPanel.visualAsset);
    });
  }, []);

  useEffect(() => {
    const runwayEl = mobileRunwayRef.current;
    const trackEl = mobileTrackRef.current;
    if (!runwayEl || !trackEl) return;

    const mm = gsap.matchMedia();

    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      const slides = gsap.utils.toArray<HTMLElement>('.mobile-project-slide', trackEl);
      if (slides.length <= 1) return;

      const tween = gsap.to(slides, {
        xPercent: -100 * (slides.length - 1),
        ease: 'none',
        scrollTrigger: {
          trigger: runwayEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.95,
          refreshPriority: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              slides.length - 1,
              Math.max(0, Math.round(self.progress * (slides.length - 1)))
            );
            setMobileSlideIndex((prev) => (prev === idx ? prev : idx));
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  const scrollToMobileSlide = (targetIdx: number) => {
    const clampedIdx = Math.min(count - 1, Math.max(0, targetIdx));
    const runwayEl = mobileRunwayRef.current;
    if (!runwayEl) return;

    const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduce) {
      const slides = mobileTrackRef.current?.querySelectorAll<HTMLElement>('.mobile-project-slide');
      slides?.[clampedIdx]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      setMobileSlideIndex(clampedIdx);
      return;
    }

    const runwayTop = runwayEl.getBoundingClientRect().top + window.scrollY;
    const maxScroll = Math.max(1, runwayEl.offsetHeight - window.innerHeight);
    const targetY = runwayTop + (clampedIdx / Math.max(1, count - 1)) * maxScroll;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const handleMobileTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (!t) return;
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleMobileTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const t = e.changedTouches[0];
    if (!start || !t) return;

    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0 && mobileSlideIndex < count - 1) {
        scrollToMobileSlide(mobileSlideIndex + 1);
      } else if (dx > 0 && mobileSlideIndex > 0) {
        scrollToMobileSlide(mobileSlideIndex - 1);
      }
    }
  };

  const handleSelectProject = (slug: string) => {
    if (onSelectProject) {
      onSelectProject(slug);
      return;
    }
    window.history.pushState({}, '', `/projects/${slug}`);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  const mobileThemeVars = {
    '--proj-accent': mobileActiveTheme.accent,
  } as CSSProperties;

  const desktopThemeVars = {
    '--proj-hue': `${activeTheme.hue}deg`,
    '--proj-sat': `${activeTheme.saturation}%`,
    '--proj-accent': activeTheme.accent,
  } as CSSProperties;

  return (
    <section
      id="projects"
      className="projects-section py-0 md:py-28 bg-white relative overflow-x-clip border-t border-zinc-200"
    >
      {/* Mobile Only: CSS Sticky Runway + Smooth GSAP Horizontal Scrub (no pin jitter) */}
      <div
        ref={mobileRunwayRef}
        className="mobile-projects-runway md:hidden"
        style={mobileThemeVars}
      >
        <div className="mobile-projects-sticky">
          <header className="projects-heading">
            <div>
              <p className="projects-eyebrow">Featured Work</p>
              <h2>Projects</h2>
              <span className="projects-heading-rule" />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous project"
                disabled={mobileSlideIndex === 0}
                onClick={() => scrollToMobileSlide(mobileSlideIndex - 1)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 disabled:opacity-35 transition-opacity"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-xs font-mono text-zinc-500 tabular-nums min-w-[3.2rem] text-center">
                <span className="text-zinc-900 font-semibold">
                  {String(mobileSlideIndex + 1).padStart(2, '0')}
                </span>
                {' / '}
                {String(count).padStart(2, '0')}
              </span>
              <button
                type="button"
                aria-label="Next project"
                disabled={mobileSlideIndex === count - 1}
                onClick={() => scrollToMobileSlide(mobileSlideIndex + 1)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 disabled:opacity-35 transition-opacity"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </header>

          <div
            className="mobile-horizontal-viewport"
            onTouchStart={handleMobileTouchStart}
            onTouchEnd={handleMobileTouchEnd}
          >
            <div ref={mobileTrackRef} className="mobile-horizontal-track">
              {showcaseData.map((item) => (
                <div key={item.id} className="mobile-project-slide">
                  <MobileProjectShortCard
                    project={item}
                    onSelect={handleSelectProject}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center gap-1.5 mt-3.5" aria-label="Choose mobile project">
            {showcaseData.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`View ${item.leftPanel.header}`}
                onClick={() => scrollToMobileSlide(idx)}
                className="h-1.5 rounded-full transition-all duration-200 cursor-pointer"
                style={{
                  width: idx === mobileSlideIndex ? '1.5rem' : '0.375rem',
                  backgroundColor:
                    idx === mobileSlideIndex
                      ? mobileActiveTheme.accent
                      : '#d4d4d8',
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Desktop & Tablet Only: 3D Perspective Stacked Card Carousel with image-matched colors */}
      <div
        className="hidden md:block projects-shell max-w-6xl mx-auto px-6 relative z-10"
        style={desktopThemeVars}
      >
        <header className="projects-heading">
          <div>
            <p className="projects-eyebrow">Featured Work</p>
            <h2>Projects</h2>
            <span className="projects-heading-rule" />
          </div>
        </header>

        <div className="proj-3d-wrapper">
          <div className="proj-3d-stage">
            <div className="proj-3d-carousel">
              {active > 0 && (
                <button
                  type="button"
                  className="proj-3d-nav proj-3d-nav--left"
                  aria-label="Previous project"
                  onClick={() => setActive((i) => Math.max(0, i - 1))}
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              )}

              {showcaseData.map((item, i) => {
                const diff = active - i;
                const absDiff = Math.abs(diff);
                const style = {
                  '--active': i === active ? 1 : 0,
                  '--offset': diff / 3,
                  '--direction': Math.sign(diff),
                  '--abs-offset': absDiff / 3,
                  zIndex: count - absDiff,
                  pointerEvents: active === i ? 'auto' : 'none',
                  opacity: absDiff >= MAX_VISIBILITY ? 0 : 1,
                  display: absDiff > MAX_VISIBILITY ? 'none' : 'block',
                } as CSSProperties;

                return (
                  <div
                    key={item.id}
                    className="proj-3d-card-container"
                    style={style}
                  >
                    <DesktopProject3DCard
                      project={item}
                      index={i}
                      total={count}
                      onSelect={handleSelectProject}
                    />
                  </div>
                );
              })}

              {active < count - 1 && (
                <button
                  type="button"
                  className="proj-3d-nav proj-3d-nav--right"
                  aria-label="Next project"
                  onClick={() => setActive((i) => Math.min(count - 1, i + 1))}
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}
            </div>
          </div>

          <nav className="flex gap-2.5 items-center mt-2" aria-label="Choose a project">
            {showcaseData.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(idx)}
                className="h-2 transition-all duration-300 rounded-full cursor-pointer"
                style={{
                  width: idx === active ? '2rem' : '0.5rem',
                  backgroundColor: idx === active ? activeTheme.accent : '#d4d4d8',
                }}
                aria-label={`Jump to ${item.leftPanel.header}`}
              />
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
};
