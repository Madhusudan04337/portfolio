import { useCallback, useEffect, useState, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Github,
  Globe,
  Layers,
  Maximize2,
  X,
} from 'lucide-react';
import { showcaseData, type ProjectItem } from '../data';

interface ProjectDetailProps {
  project: ProjectItem;
  onBack: () => void;
  onSelectProject: (slug: string) => void;
}

function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return 'Live Deployment';
  }
}

function StageAmbientPattern({
  primary,
  secondary,
}: {
  primary: string;
  secondary: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full select-none"
      viewBox="0 0 600 420"
      preserveAspectRatio="xMidYMid slice"
    >
      <circle cx="52" cy="48" r="3" fill={primary} fillOpacity="0.28" />
      <circle cx="540" cy="64" r="4" fill={secondary} fillOpacity="0.25" />
      <circle cx="84" cy="364" r="3.5" fill={primary} fillOpacity="0.24" />
      <circle cx="516" cy="348" r="3" fill={secondary} fillOpacity="0.28" />
      <circle cx="542" cy="210" r="14" fill="none" stroke={primary} strokeOpacity="0.18" strokeWidth="1.25" />
      <circle cx="66" cy="240" r="10" fill="none" stroke={secondary} strokeOpacity="0.22" strokeWidth="1.25" />
      <path
        d="M498 112 L501 119 L508 122 L501 125 L498 132 L495 125 L488 122 L495 119 Z"
        fill={primary}
        fillOpacity="0.26"
      />
      <path
        d="M96 102 L98 107 L103 109 L98 111 L96 116 L94 111 L89 109 L94 107 Z"
        fill={secondary}
        fillOpacity="0.25"
      />
    </svg>
  );
}

function AdjacentProjectCard({
  item,
  direction,
  onSelect,
}: {
  item: ProjectItem;
  direction: 'prev' | 'next';
  onSelect: (slug: string) => void;
}) {
  const [thumbFailed, setThumbFailed] = useState(false);

  useEffect(() => {
    setThumbFailed(false);
  }, [item.slug]);

  const isPrev = direction === 'prev';
  const tintBg = `hsla(${item.theme.hue}, ${Math.min(item.theme.saturation, 42)}%, 95%, 1)`;

  return (
    <a
      href={`/projects/${item.slug}`}
      onClick={(e) => {
        e.preventDefault();
        onSelect(item.slug);
      }}
      className="group flex items-center justify-between gap-4 rounded-2xl border border-zinc-200/90 bg-white p-3.5 sm:p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 min-h-[76px]"
    >
      {isPrev ? (
        <>
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-500 transition-colors group-hover:border-zinc-300 group-hover:text-zinc-900">
              <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
            </div>
            <div className="min-w-0">
              <span className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                Previous Project
              </span>
              <span className="mt-0.5 block font-display text-sm sm:text-base font-bold text-zinc-900 truncate transition-colors group-hover:text-[var(--card-accent)]"
                style={{ '--card-accent': item.theme.accent } as CSSProperties}
              >
                {item.leftPanel.header}
              </span>
            </div>
          </div>

          <div
            className="flex h-12 w-16 sm:h-14 sm:w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-zinc-200/70 p-1.5"
            style={{ backgroundColor: tintBg }}
          >
            {item.rightPanel.visualAsset && !thumbFailed ? (
              <img
                src={item.rightPanel.visualAsset}
                alt=""
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                onError={() => setThumbFailed(true)}
                className="h-full w-full object-contain rounded-md"
              />
            ) : (
              <Layers className="h-5 w-5" style={{ color: item.theme.accent }} />
            )}
          </div>
        </>
      ) : (
        <>
          <div
            className="flex h-12 w-16 sm:h-14 sm:w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-zinc-200/70 p-1.5"
            style={{ backgroundColor: tintBg }}
          >
            {item.rightPanel.visualAsset && !thumbFailed ? (
              <img
                src={item.rightPanel.visualAsset}
                alt=""
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                onError={() => setThumbFailed(true)}
                className="h-full w-full object-contain rounded-md"
              />
            ) : (
              <Layers className="h-5 w-5" style={{ color: item.theme.accent }} />
            )}
          </div>

          <div className="flex flex-1 items-center justify-end gap-3.5 min-w-0 text-right">
            <div className="min-w-0">
              <span className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                Next Project
              </span>
              <span
                className="mt-0.5 block font-display text-sm sm:text-base font-bold text-zinc-900 truncate transition-colors group-hover:text-[var(--card-accent)]"
                style={{ '--card-accent': item.theme.accent } as CSSProperties}
              >
                {item.leftPanel.header}
              </span>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-500 transition-colors group-hover:border-zinc-300 group-hover:text-zinc-900">
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </div>
          </div>
        </>
      )}
    </a>
  );
}

export function ProjectDetail({
  project,
  onBack,
  onSelectProject,
}: ProjectDetailProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const currentIndex = showcaseData.findIndex((p) => p.slug === project.slug);
  const safeIndex = currentIndex >= 0 ? currentIndex : 0;
  const prevProject =
    showcaseData[(safeIndex - 1 + showcaseData.length) % showcaseData.length];
  const nextProject = showcaseData[(safeIndex + 1) % showcaseData.length];

  useEffect(() => {
    setImgFailed(false);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [project.slug]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxOpen) {
        setLightboxOpen(false);
        return;
      }
      if (lightboxOpen) return;
      if (e.key === 'ArrowLeft') {
        onSelectProject(prevProject.slug);
      } else if (e.key === 'ArrowRight') {
        onSelectProject(nextProject.slug);
      }
    },
    [lightboxOpen, nextProject.slug, onSelectProject, prevProject.slug]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const { hue, saturation, accent, particlePrimary, particleSecondary } =
    project.theme;
  const stageTint = `hsla(${hue}, ${Math.min(saturation, 42)}%, 95.5%, 1)`;
  const softAura = `hsla(${hue}, ${Math.min(saturation, 55)}%, 52%, 0.08)`;
  const liveHost = getHostname(project.liveUrl);

  const themeVars = {
    '--proj-detail-accent': accent,
  } as CSSProperties;

  const fadeTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <article
      style={themeVars}
      className="relative min-h-[82vh] bg-[#FAFAFA] pt-5 pb-14 sm:pt-7 sm:pb-16 md:pt-28 md:pb-20 overflow-x-clip"
    >
      {/* Subtle Top Architectural Radial Wash matching Project Theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
        style={{
          background: `radial-gradient(ellipse 75% 65% at 68% 12%, ${softAura}, transparent 75%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Utility Navigation Strip */}
        <div className="flex items-center justify-between gap-4 pb-6 md:pb-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-1.5 text-sm font-semibold text-zinc-600 transition-colors hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span>Back to Projects</span>
          </button>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className="text-xs font-mono text-zinc-500 tabular-nums whitespace-nowrap">
              <span className="font-semibold text-zinc-900">
                {String(safeIndex + 1).padStart(2, '0')}
              </span>
              {' / '}
              {String(showcaseData.length).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject.slug)}
                aria-label={`Previous project: ${prevProject.leftPanel.header}`}
                className="flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-400 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectProject(nextProject.slug)}
                aria-label={`Next project: ${nextProject.leftPanel.header}`}
                className="flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-400 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Split-Screen Editorial Hero */}
        <motion.section
          key={project.slug}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={fadeTransition}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          {/* Left Column: Typography & Actions */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6 order-1">
            {/* Unboxed Metadata Line */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-zinc-500">
              <span
                className="font-semibold"
                style={{ color: accent }}
              >
                {project.leftPanel.role ?? 'Featured Project'}
              </span>
              <span aria-hidden="true" className="text-zinc-300">·</span>
              <span className="font-mono tabular-nums">{liveHost}</span>
              {project.technologies.length > 0 && (
                <>
                  <span aria-hidden="true" className="text-zinc-300">·</span>
                  <span>{project.technologies[0]}</span>
                </>
              )}
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl font-bold tracking-tight text-zinc-900 leading-[1.08] text-balance">
              {project.leftPanel.header}
            </h1>

            <p className="text-base sm:text-[1.0625rem] text-zinc-600 leading-relaxed max-w-xl">
              {project.leftPanel.body}
            </p>

            {/* Primary & Secondary Action Controls */}
            <div className="pt-1 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                style={{ backgroundColor: accent }}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
              >
                <span>{project.leftPanel.buttonText}</span>
                <ExternalLink className="h-4 w-4 shrink-0" />
              </a>

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-800 transition-colors hover:border-zinc-900 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
                >
                  <Github className="h-4 w-4 shrink-0" />
                  <span>View Source</span>
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Tinted Artwork Showcase Stage */}
          <div className="lg:col-span-7 order-2">
            <div
              className="group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-zinc-200/90 p-4 sm:p-6 lg:p-8"
              style={{
                backgroundColor: stageTint,
                backgroundImage: `radial-gradient(circle at 1px 1px, hsla(${hue}, 38%, 42%, 0.14) 1px, transparent 0)`,
                backgroundSize: '20px 20px',
              }}
            >
              <StageAmbientPattern
                primary={particlePrimary}
                secondary={particleSecondary}
              />

              {project.rightPanel.visualAsset && !imgFailed ? (
                <div className="relative z-10 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label={`Expand ${project.leftPanel.header} preview`}
                    className="relative block w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 rounded-xl"
                  >
                    <img
                      src={project.rightPanel.visualAsset}
                      alt={`${project.leftPanel.header} showcase`}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      onError={() => setImgFailed(true)}
                      className="mx-auto block max-h-[320px] sm:max-h-[430px] lg:max-h-[460px] w-auto max-w-full rounded-xl object-contain shadow-[0_18px_45px_-18px_rgba(24,24,27,0.28)] transition-transform duration-300 group-hover:scale-[1.012]"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open full-screen preview"
                    className="absolute right-0 bottom-0 sm:right-1 sm:bottom-1 flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-zinc-200/90 bg-white/95 text-zinc-700 shadow-sm backdrop-blur-sm transition-all hover:scale-105 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 cursor-pointer"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div className="relative z-10 flex aspect-[16/10] w-full flex-col items-center justify-center rounded-xl bg-white/80 p-8 text-center">
                  <Layers className="mb-3 h-10 w-10" style={{ color: accent }} />
                  <p className="font-display text-xl font-bold text-zinc-900">
                    {project.leftPanel.header}
                  </p>
                  {project.rightPanel.previewText && (
                    <p className="mt-1 text-sm text-zinc-500">
                      {project.rightPanel.previewText}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </motion.section>

        {/* Below-the-Split: Numbered Highlights + Specifications & Stack */}
        <section
          aria-label="Project details and specifications"
          className="mt-10 sm:mt-14 lg:mt-16 border-t border-zinc-200/80 pt-8 sm:pt-12 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-14"
        >
          {/* Key Highlights List */}
          <div className="md:col-span-7">
            <div className="flex items-baseline justify-between gap-4 mb-4 sm:mb-5">
              <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                Key Highlights
              </h2>
              <span className="text-xs font-mono text-zinc-400 tabular-nums">
                {String(project.features.length).padStart(2, '0')} items
              </span>
            </div>

            <ol className="divide-y divide-zinc-200/80 border-y border-zinc-200/80">
              {project.features.map((feature, idx) => (
                <li
                  key={feature}
                  className="flex items-baseline gap-4 sm:gap-5 py-4 sm:py-5"
                >
                  <span
                    className="font-mono text-xs sm:text-sm font-semibold tabular-nums shrink-0"
                    style={{ color: accent }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="text-sm sm:text-base font-medium text-zinc-800 leading-relaxed">
                    {feature}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Technical Stack & Quick Specs Surface */}
          <div className="md:col-span-5">
            <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 sm:p-7">
              <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-5">
                Specifications & Stack
              </h2>

              <dl className="divide-y divide-zinc-100 text-sm">
                <div className="flex items-center justify-between gap-4 py-3 first:pt-0">
                  <dt className="text-zinc-500">Scope</dt>
                  <dd className="font-semibold text-zinc-900 text-right">
                    {project.leftPanel.role ?? 'Full-Stack Build'}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="inline-flex items-center gap-1.5 text-zinc-500">
                    <Globe className="h-3.5 w-3.5 shrink-0" />
                    <span>Live Host</span>
                  </dt>
                  <dd className="min-w-0 text-right">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-zinc-900 hover:underline truncate max-w-[200px] sm:max-w-[220px]"
                      style={{ color: accent }}
                    >
                      <span className="truncate">{liveHost}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  </dd>
                </div>

                {project.repoUrl && (
                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="inline-flex items-center gap-1.5 text-zinc-500">
                      <Code2 className="h-3.5 w-3.5 shrink-0" />
                      <span>Repository</span>
                    </dt>
                    <dd className="text-right">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-zinc-800 hover:text-zinc-900 hover:underline"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    </dd>
                  </div>
                )}
              </dl>

              {project.technologies?.length > 0 && (
                <div className="mt-5 pt-5 border-t border-zinc-100">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-3.5">
                    Technologies
                  </h3>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="flex items-center gap-2 text-sm font-medium text-zinc-800 min-w-0"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-[2px] shrink-0"
                          style={{ backgroundColor: accent }}
                        />
                        <span className="truncate">{tech}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Bottom Prev / Next Project Navigation */}
        <nav
          aria-label="Adjacent projects"
          className="mt-12 sm:mt-14 lg:mt-16 border-t border-zinc-200/80 pt-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <AdjacentProjectCard
            item={prevProject}
            direction="prev"
            onSelect={onSelectProject}
          />
          <AdjacentProjectCard
            item={nextProject}
            direction="next"
            onSelect={onSelectProject}
          />
        </nav>
      </div>

      {/* Fullscreen Preview Lightbox Modal */}
      {lightboxOpen && project.rightPanel.visualAsset && !imgFailed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.leftPanel.header} full preview`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-zinc-950/92 p-4 sm:p-8 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close preview"
            className="fixed top-4 right-4 sm:top-6 sm:right-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-zinc-900/90 text-white transition-colors hover:bg-white hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-w-5xl flex-col items-center gap-4"
          >
            <img
              src={project.rightPanel.visualAsset}
              alt={`${project.leftPanel.header} enlarged preview`}
              referrerPolicy="no-referrer"
              className="max-h-[78vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
            />
            <div className="flex flex-wrap items-center justify-center gap-4 text-center">
              <p className="font-display text-base sm:text-lg font-semibold text-white">
                {project.leftPanel.header}
              </p>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                style={{ backgroundColor: accent }}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-white hover:opacity-90 whitespace-nowrap"
              >
                <span>{project.leftPanel.buttonText}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
