import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Award, Check, CheckCircle2, ExternalLink, MapPin } from 'lucide-react';
import { achievementsCarouselData, type AchievementSlide } from '../data';
import { SymposymCardSwiper } from './SymposymCardSwiper';

interface AchievementDetailProps {
  achievement: AchievementSlide;
  onBack: () => void;
  onSelectAchievement: (slug: string) => void;
}

export function AchievementDetail({
  achievement,
  onBack,
  onSelectAchievement,
}: AchievementDetailProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [achievement.slug]);

  const currentIndex = achievementsCarouselData.findIndex((a) => a.slug === achievement.slug);
  const prevItem =
    achievementsCarouselData[(currentIndex - 1 + achievementsCarouselData.length) % achievementsCarouselData.length];
  const nextItem =
    achievementsCarouselData[(currentIndex + 1) % achievementsCarouselData.length];

  const visualSrc = achievement.right_panel?.visual_asset ?? achievement.preview_asset;

  return (
    <article className="py-10 md:py-16 bg-zinc-50 min-h-[75vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Back Navigation */}
        <div className="mb-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 min-h-[44px] px-1 text-sm font-semibold text-zinc-600 hover:text-[#5E35B1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5E35B1] rounded-lg cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Back to Achievements</span>
          </button>
        </div>

        {/* Heading & Actions Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-zinc-200/80">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500 font-mono tabular-nums">
              <span>
                Achievement {String(currentIndex + 1).padStart(2, '0')} /{' '}
                {String(achievementsCarouselData.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-sans font-semibold text-[#5E35B1]">{achievement.category}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-zinc-900 tracking-tight text-balance leading-[1.1]">
              {achievement.left_panel.header}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {achievement.left_panel.link ? (
              <a
                href={achievement.left_panel.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#5E35B1] text-white text-sm font-semibold hover:bg-[#4A32A1] transition-colors shadow-sm whitespace-nowrap shrink-0"
              >
                <span>{achievement.left_panel.button_text}</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-sm font-semibold text-zinc-700">
                <CheckCircle2 className="w-4 h-4 text-[#5E35B1] shrink-0" />
                <span>{achievement.left_panel.status_label ?? 'Verified Milestone'}</span>
              </span>
            )}
          </div>
        </header>

        {/* Visual Showcase */}
        <div className="my-8 md:my-10 rounded-none sm:rounded-2xl border border-zinc-200/80 bg-zinc-100/70 p-0 sm:p-4 overflow-hidden">
          {achievement.type === 'swiper' ? (
            <div className="w-full min-h-[340px] sm:min-h-[420px] p-2 sm:p-4 flex items-center justify-center">
              <SymposymCardSwiper standalone={false} />
            </div>
          ) : visualSrc && !imgFailed ? (
            <img
              src={visualSrc}
              alt={achievement.left_panel.header}
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              onError={() => setImgFailed(true)}
              className="block max-w-full max-h-[460px] sm:max-h-[600px] w-auto h-auto object-contain mx-auto rounded-none sm:rounded-xl"
            />
          ) : (
            <div className="aspect-[16/9] w-full bg-gradient-to-br from-zinc-100 to-zinc-200/80 flex flex-col items-center justify-center p-8 text-center">
              <Award className="w-10 h-10 text-[#5E35B1] mb-3" />
              <p className="font-display font-bold text-xl text-zinc-900">
                {achievement.left_panel.header}
              </p>
            </div>
          )}
        </div>

        {/* Description & Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-2">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3">
                Description
              </h2>
              <p className="text-base sm:text-lg text-zinc-700 leading-relaxed">
                {achievement.left_panel.body}
              </p>
            </div>

            <div className="pt-6 border-t border-zinc-200/80 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-zinc-700">
              <span className="inline-flex items-center gap-2">
                <Award className="w-4 h-4 text-[#5E35B1] shrink-0" />
                {achievement.left_panel.organizer}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#5E35B1] shrink-0" />
                {achievement.left_panel.location}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-4">
              Highlights
            </h2>
            <ul className="divide-y divide-zinc-200/80 border-y border-zinc-200/80">
              {achievement.left_panel.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 py-3.5 text-sm sm:text-base text-zinc-800 leading-relaxed"
                >
                  <Check className="w-4 h-4 text-[#5E35B1] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Prev / Next Achievement Navigation */}
        <nav
          aria-label="Adjacent achievements"
          className="mt-14 pt-8 border-t border-zinc-200/80 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <a
            href={`/achievements/${prevItem.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onSelectAchievement(prevItem.slug);
            }}
            className="group flex items-center justify-between gap-4 p-4 rounded-2xl border border-zinc-200/80 bg-white hover:border-[#5E35B1]/40 transition-colors min-h-[64px]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <ArrowLeft className="w-4 h-4 text-zinc-400 group-hover:text-[#5E35B1] group-hover:-translate-x-0.5 transition-all shrink-0" />
              <div className="min-w-0">
                <span className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                  Previous
                </span>
                <span className="block font-display font-bold text-sm sm:text-base text-zinc-900 truncate group-hover:text-[#5E35B1] transition-colors">
                  {prevItem.left_panel.header}
                </span>
              </div>
            </div>
          </a>

          <a
            href={`/achievements/${nextItem.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onSelectAchievement(nextItem.slug);
            }}
            className="group flex items-center justify-between gap-4 p-4 rounded-2xl border border-zinc-200/80 bg-white hover:border-[#5E35B1]/40 transition-colors min-h-[64px] sm:text-right"
          >
            <div className="flex items-center justify-between sm:justify-end gap-3 w-full min-w-0">
              <div className="min-w-0">
                <span className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                  Next
                </span>
                <span className="block font-display font-bold text-sm sm:text-base text-zinc-900 truncate group-hover:text-[#5E35B1] transition-colors">
                  {nextItem.left_panel.header}
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-[#5E35B1] group-hover:translate-x-0.5 transition-all shrink-0" />
            </div>
          </a>
        </nav>
      </div>
    </article>
  );
}
