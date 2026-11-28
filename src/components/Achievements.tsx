import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { achievementsData, achievementsCarouselData, type AchievementSlide } from "../data";
import { MapPin, Calendar, ArrowRight, ArrowUpRight, Award, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { SymposymCardSwiper } from "./SymposymCardSwiper";
import "./AchievementsCarousel.css";

const MAX_VISIBILITY = 3;

function preloadImage(src?: string) {
  if (!src) return;
  const img = new Image();
  img.src = src;
}

// For stats using count_up_interpolation
function CountUpStat({ data }: { data: any }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);

  const durationSec = data.id === "symposium_wins" ? 2 : 2.5;

  useEffect(() => {
    if (inView) {
      animate(count, data.value, { duration: durationSec, ease: "easeOut" });
    }
  }, [inView, count, data.value, durationSec]);

  return (
    <div ref={ref} className="relative z-10 flex flex-col items-center justify-center p-6 rounded-3xl bg-white/80 backdrop-blur-sm border border-zinc-200 hover:border-[#5E35B1]/40 transition-colors group shadow-sm hover:shadow-lg transition-all">
      <div className="absolute inset-0 bg-[#5E35B1]/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
      <div className="text-5xl md:text-6xl font-display font-bold text-[#5E35B1] mb-4 drop-shadow-[0_0_15px_rgba(94,53,177,0.3)]">
        {data.prefix}
        <motion.span>{rounded}</motion.span>
        {data.suffix}
      </div>
      <div className="text-sm md:text-base text-zinc-600 font-medium text-center">
        {data.label}
      </div>
    </div>
  );
}

// For stats using fade_in_scale
function FadeInStat({ data }: { data: any }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
      transition={{ delay: 0.5, duration: 0.8 }}
      className="relative z-10 flex flex-col items-center justify-center p-6 rounded-3xl bg-white/80 backdrop-blur-sm border border-zinc-200 hover:border-[#5E35B1]/40 transition-colors group shadow-xl shadow-zinc-200/50"
    >
      <div className="absolute inset-0 bg-[#5E35B1]/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />

      <div className="w-14 h-14 rounded-full bg-[#5E35B1]/20 flex items-center justify-center text-[#5E35B1] border border-[#5E35B1]/30 mb-5 drop-shadow-[0_0_15px_rgba(94,53,177,0.3)]">
        <span className="text-3xl font-display font-bold">{data.value}</span>
      </div>

      <div className="text-base text-zinc-800 font-semibold mb-4 text-center max-w-[200px] leading-tight">
        {data.label}
      </div>

      <div className="flex flex-col items-center gap-2 text-xs text-zinc-500 font-mono">
        <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> April 2026</span>
        <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Chennai</span>
      </div>
    </motion.div>
  );
}

function ParticleField() {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid slice"
    >
      <circle cx="46" cy="54" r="3" fill="#8B5CF6" fillOpacity="0.26" />
      <circle cx="348" cy="64" r="4" fill="#EC4899" fillOpacity="0.22" />
      <circle cx="88" cy="342" r="3.5" fill="#8B5CF6" fillOpacity="0.22" />
      <circle cx="328" cy="336" r="2.5" fill="#5E35B1" fillOpacity="0.28" />
      <circle cx="24" cy="212" r="2" fill="#EC4899" fillOpacity="0.24" />
      <circle cx="374" cy="196" r="2.5" fill="#8B5CF6" fillOpacity="0.24" />

      <circle cx="316" cy="96" r="10" fill="none" stroke="#8B5CF6" strokeOpacity="0.2" strokeWidth="1.25" />
      <circle cx="62" cy="284" r="12" fill="none" stroke="#EC4899" strokeOpacity="0.18" strokeWidth="1.25" />
      <circle cx="352" cy="272" r="7" fill="none" stroke="#5E35B1" strokeOpacity="0.18" strokeWidth="1.25" />

      <path
        d="M72 96 L75 103 L82 106 L75 109 L72 116 L69 109 L62 106 L69 103 Z"
        fill="#8B5CF6"
        fillOpacity="0.22"
        className="ach-particle-float"
      />
      <path
        d="M326 178 L328 183 L333 185 L328 187 L326 192 L324 187 L319 185 L324 183 Z"
        fill="#EC4899"
        fillOpacity="0.2"
      />
      <path
        d="M118 38 L120 42 L124 44 L120 46 L118 50 L116 46 L112 44 L116 42 Z"
        fill="#5E35B1"
        fillOpacity="0.2"
      />
    </svg>
  );
}

function AchievementCardContent({
  item,
  index,
  total,
  onSelect,
}: {
  item: AchievementSlide;
  index: number;
  total: number;
  onSelect: (slug: string) => void;
}) {
  const visualSrc = item.right_panel?.visual_asset ?? item.preview_asset;

  return (
    <div className="ach-3d-card">
      <div className="ach-3d-card-inner">
        {/* Mobile Card Layout inside 3D Carousel */}
        <div className="flex flex-col h-full md:hidden">
          <div className="ach-particle-stage relative w-full h-56 overflow-hidden shrink-0 flex items-center justify-center p-2">
            <ParticleField />
            {visualSrc ? (
              <img
                src={visualSrc}
                alt={item.left_panel.header}
                referrerPolicy="no-referrer"
                loading="eager"
                decoding="async"
                className="relative z-10 max-w-full max-h-full w-auto h-auto object-contain rounded-lg shadow-sm"
              />
            ) : (
              <div className="relative z-10 w-full h-full flex items-center justify-center">
                <Award className="w-8 h-8 text-[#5E35B1]" />
              </div>
            )}
          </div>

          <div className="p-4 flex flex-col flex-1 justify-between min-h-0">
            <div className="space-y-1.5 min-h-0">
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-zinc-500">
                <span className="font-semibold text-[#5E35B1] truncate">{item.category}</span>
                <span className="tabular-nums shrink-0">
                  {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>
              </div>
              <h4 className="font-display font-bold text-base text-zinc-900 leading-snug line-clamp-2">
                {item.left_panel.header}
              </h4>
              <p className="text-xs text-zinc-600 leading-relaxed line-clamp-2">
                {item.left_panel.body}
              </p>
            </div>

            <a
              href={`/achievements/${item.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onSelect(item.slug);
              }}
              className="mt-2 pt-2.5 border-t border-zinc-100 flex items-center justify-between text-xs font-semibold text-[#5E35B1] min-h-[36px] shrink-0"
            >
              <span>View achievement</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>

        {/* Desktop Split Card Layout inside 3D Carousel */}
        <div className="hidden md:grid md:grid-cols-2 h-full">
          <div className="p-7 lg:p-8 flex flex-col justify-between h-full text-left min-h-0">
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wider text-[#5E35B1] bg-[#5E35B1]/10 border border-[#5E35B1]/15">
                {item.category}
              </span>
              <span className="text-xs font-mono text-zinc-400 tabular-nums">
                <span className="text-zinc-900 font-semibold">{String(index + 1).padStart(2, "0")}</span>
                {" / "}
                {String(total).padStart(2, "0")}
              </span>
            </div>

            <div className="flex-1 flex flex-col justify-center space-y-3.5 min-h-0">
              <h4 className="text-xl lg:text-2xl font-display font-bold text-zinc-900 leading-snug tracking-tight">
                {item.left_panel.header}
              </h4>

              <p className="text-zinc-600 text-xs lg:text-sm leading-relaxed line-clamp-3">
                {item.left_panel.body}
              </p>

              <ul className="space-y-1.5 pt-0.5">
                {item.left_panel.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2 text-xs text-zinc-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#5E35B1] shrink-0 mt-0.5" />
                    <span className="line-clamp-1">{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-[11px] text-zinc-500 font-mono">
                <span className="inline-flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-[#5E35B1]" />
                  {item.left_panel.organizer}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#5E35B1]" />
                  {item.left_panel.location}
                </span>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-zinc-100 flex items-center justify-between gap-3">
              {item.left_panel.link ? (
                <a
                  href={item.left_panel.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-[#5E35B1] text-white px-4 py-2 rounded-full text-xs font-semibold transition-all shadow-sm whitespace-nowrap"
                >
                  {item.left_panel.button_text}
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold text-zinc-600 bg-zinc-100 border border-zinc-200/80">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#5E35B1]" />
                  {item.left_panel.status_label ?? "Verified Milestone"}
                </span>
              )}

              <a
                href={`/achievements/${item.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelect(item.slug);
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 hover:text-[#5E35B1] transition-colors whitespace-nowrap"
              >
                <span>Details</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="ach-particle-stage relative h-full w-full p-4 lg:p-5 flex items-center justify-center overflow-hidden min-h-0">
            <ParticleField />
            {item.type === "swiper" ? (
              <div className="relative z-10 w-full h-full flex items-center justify-center overflow-hidden">
                <SymposymCardSwiper standalone={false} />
              </div>
            ) : (
              <img
                src={item.right_panel?.visual_asset}
                alt={item.left_panel.header}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="relative z-10 max-w-full max-h-full w-auto h-auto object-contain rounded-xl shadow-md"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function AchievementCarousel({
  onSelectAchievement,
}: {
  onSelectAchievement: (slug: string) => void;
}) {
  const count = achievementsCarouselData.length;
  const [active, setActive] = useState(() => Math.min(2, count - 1));
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    achievementsCarouselData.forEach((item) => {
      preloadImage(item.right_panel?.visual_asset ?? item.preview_asset);
    });
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (delta > 40 && active > 0) {
      setActive((i) => i - 1);
    } else if (delta < -40 && active < count - 1) {
      setActive((i) => i + 1);
    }
  };

  return (
    <div className="ach-3d-wrapper">
      <div className="ach-3d-stage">
        <div
          className="ach-3d-carousel"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {active > 0 && (
            <button
              type="button"
              className="ach-3d-nav ach-3d-nav--left"
              aria-label="Previous achievement"
              onClick={() => setActive((i) => Math.max(0, i - 1))}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {achievementsCarouselData.map((item, i) => {
            const diff = active - i;
            const absDiff = Math.abs(diff);
            const style = {
              "--active": i === active ? 1 : 0,
              "--offset": diff / 3,
              "--direction": Math.sign(diff),
              "--abs-offset": absDiff / 3,
              zIndex: count - absDiff,
              pointerEvents: active === i ? "auto" : "none",
              opacity: absDiff >= MAX_VISIBILITY ? 0 : 1,
              display: absDiff > MAX_VISIBILITY ? "none" : "block",
            } as CSSProperties;

            return (
              <div
                key={item.project_id}
                className="ach-3d-card-container"
                style={style}
              >
                <AchievementCardContent
                  item={item}
                  index={i}
                  total={count}
                  onSelect={onSelectAchievement}
                />
              </div>
            );
          })}

          {active < count - 1 && (
            <button
              type="button"
              className="ach-3d-nav ach-3d-nav--right"
              aria-label="Next achievement"
              onClick={() => setActive((i) => Math.min(count - 1, i + 1))}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>
      </div>

      {/* Pagination Indicators */}
      <div className="flex gap-2.5 items-center mt-2">
        {achievementsCarouselData.map((item, idx) => (
          <button
            key={item.project_id}
            type="button"
            onClick={() => setActive(idx)}
            className={`h-2 transition-all duration-300 rounded-full ${
              idx === active ? "w-8 bg-[#5E35B1]" : "w-2 bg-zinc-300 hover:bg-zinc-400"
            }`}
            aria-label={`Jump to ${item.left_panel.header}`}
          />
        ))}
      </div>
    </div>
  );
}

export function Achievements({
  onSelectAchievement,
}: {
  onSelectAchievement?: (slug: string) => void;
}) {
  const handleSelect = (slug: string) => {
    if (onSelectAchievement) {
      onSelectAchievement(slug);
      return;
    }
    window.history.pushState({}, "", `/achievements/${slug}`);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  return (
    <section className="py-24 md:py-32 px-6 relative overflow-hidden bg-zinc-50 border-t border-zinc-200" id="achievements">
      {/* Background Style: curved_vector_wave simulation */}
      <div className="absolute inset-0 w-full h-full pointer-events-none opacity-50 select-none overflow-hidden flex flex-col">
        <svg className="absolute w-full top-0 text-zinc-200 drop-shadow-sm" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path fill="currentColor" fillOpacity="1" d="M0,192L80,181.3C160,171,320,149,480,165.3C640,181,800,235,960,234.7C1120,235,1280,181,1360,154.7L1440,128L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z"></path>
        </svg>
        <div className="absolute w-full h-[500px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#5E35B1]/20 via-zinc-50/0 to-transparent left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 blur-[80px]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-[10px] md:text-xs uppercase tracking-widest text-[#5E35B1] font-mono mb-4 font-bold">THE STATS</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold text-zinc-900 tracking-tight">Milestones & Achievements</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
          {achievementsData.map((stat) => (
            stat.id === "google_bootcamps"
              ? <FadeInStat key={stat.id} data={stat} />
              : <CountUpStat key={stat.id} data={stat} />
          ))}
        </div>

        {/* 3D Perspective Stacked Carousel */}
        <AchievementCarousel onSelectAchievement={handleSelect} />
      </div>
    </section>
  );
}
