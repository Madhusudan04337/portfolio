import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  achievementsData,
  achievementsCarouselData,
  achievementSphereItems,
} from "../data";
import { ArrowUpRight, Award, Check, CheckCircle2, ExternalLink, MapPin } from "lucide-react";
import "./AchievementsCarousel.css";

gsap.registerPlugin(ScrollTrigger);

const DESKTOP_CARD_TILTS = [-6, 7, -4, 6, -7];

function easeInOutQuad(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function preloadImage(src?: string) {
  if (!src) return;
  const img = new Image();
  img.src = src;
}

function CountUpStat({ data }: { data: (typeof achievementsData)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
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
    <div
      ref={ref}
      className="relative z-10 flex flex-col items-center justify-center p-6 rounded-3xl bg-white/80 backdrop-blur-sm border border-zinc-200 hover:border-[#5E35B1]/40 group shadow-sm hover:shadow-lg transition-all"
    >
      <div className="absolute inset-0 bg-[#5E35B1]/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
      <div className="text-5xl md:text-6xl font-display font-bold text-[#5E35B1] mb-4 drop-shadow-[0_0_15px_rgba(94,53,177,0.3)] tabular-nums">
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

interface SphereCardGeometry {
  x: number;
  y: number;
  z: number;
  rotX: number;
  rotY: number;
}

function computeSphereGeometry(count: number, radius: number): SphereCardGeometry[] {
  return Array.from({ length: count }, (_, i) => {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;

    const x = radius * Math.cos(theta) * Math.sin(phi);
    const y = radius * Math.sin(theta) * Math.sin(phi);
    const z = radius * Math.cos(phi);

    const rotY = Math.atan2(x, z) * (180 / Math.PI);
    const rotX = Math.asin(-y / radius) * (180 / Math.PI);

    return { x, y, z, rotX, rotY };
  });
}

/* ============================================================================
   MOBILE ONLY (< 768px): 3D Fibonacci Globe Scrolling Animation
   ============================================================================ */
function MobileAchievementSphere({
  onSelectAchievement,
}: {
  onSelectAchievement: (slug: string) => void;
}) {
  const galleryRef = useRef<HTMLDivElement>(null);
  const sphereRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const radius = 146;
  const count = achievementSphereItems.length;
  const geometries = useMemo(() => computeSphereGeometry(count, radius), [count, radius]);
  const geometriesRef = useRef(geometries);
  geometriesRef.current = geometries;

  useEffect(() => {
    const galleryEl = galleryRef.current;
    const sphereEl = sphereRef.current;
    if (!galleryEl || !sphereEl) return;

    const updateSphereFocus = (ryDeg: number, rxDeg: number) => {
      sphereEl.style.transform = `rotateX(${rxDeg}deg) rotateY(${ryDeg}deg)`;

      const ry = (ryDeg * Math.PI) / 180;
      const rx = (rxDeg * Math.PI) / 180;
      const cosRy = Math.cos(ry);
      const sinRy = Math.sin(ry);
      const cosRx = Math.cos(rx);
      const sinRx = Math.sin(rx);

      const geomList = geometriesRef.current;

      let bestIdx = 0;
      let bestZ = -Infinity;

      geomList.forEach((g, idx) => {
        const z1 = -g.x * sinRy + g.z * cosRy;
        const z2 = g.y * sinRx + z1 * cosRx;

        if (z2 > bestZ) {
          bestZ = z2;
          bestIdx = idx;
        }

        const cardEl = cardRefs.current[idx];
        if (cardEl) {
          if (z2 > radius * 0.5) {
            cardEl.classList.add("active-card");
          } else {
            cardEl.classList.remove("active-card");
          }
        }
      });

      setActiveIndex((prev) => (prev === bestIdx ? prev : bestIdx));
    };

    const mm = gsap.matchMedia();

    mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
      const rotationState = { ry: -18, rx: -8 };
      updateSphereFocus(rotationState.ry, rotationState.rx);

      const tween = gsap.to(rotationState, {
        ry: 522,
        rx: 28,
        ease: "none",
        scrollTrigger: {
          trigger: galleryEl,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          refreshPriority: -1,
          invalidateOnRefresh: true,
          onUpdate: () => {
            updateSphereFocus(rotationState.ry, rotationState.rx);
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    mm.add("(max-width: 767px) and (prefers-reduced-motion: reduce)", () => {
      updateSphereFocus(-18, 10);
    });

    return () => {
      mm.revert();
    };
  }, []);

  const activeItem = achievementSphereItems[activeIndex] ?? achievementSphereItems[0];
  const milestonePos = Math.max(
    0,
    achievementsCarouselData.findIndex((m) => m.slug === activeItem.slug)
  );

  return (
    <div ref={galleryRef} className="ach-mobile-sphere-only ach-gallery-container">
      <div className="ach-grid-overlay" aria-hidden="true" />

      <div className="ach-scene">
        <svg
          className="ach-network-lines"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,52 Q28,32 54,52 T100,48"
            stroke="rgba(94, 53, 177, 0.11)"
            strokeWidth="0.18"
            fill="none"
          />
          <path
            d="M18,0 L82,100"
            stroke="rgba(24, 24, 27, 0.05)"
            strokeWidth="0.15"
            fill="none"
          />
        </svg>

        <div className="ach-scene-inner">
          <div className="ach-sphere-viewport">
            <div ref={sphereRef} className="ach-sphere">
              {achievementSphereItems.map((item, i) => {
                const g = geometries[i];
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      cardRefs.current[i] = el;
                    }}
                    type="button"
                    aria-label={`View ${item.title}`}
                    onClick={() => onSelectAchievement(item.slug)}
                    className="ach-clay-card"
                    style={{
                      transform: `translate3d(${g.x}px, ${g.y}px, ${g.z}px) rotateY(${g.rotY}deg) rotateX(${g.rotX}deg)`,
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      decoding="async"
                      className={item.objectPosition === "top" ? "object-top" : "object-center"}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ach-floating-title">
            <div className="text-xs font-mono text-zinc-500 tabular-nums mb-1.5">
              <span className="text-[#5E35B1] font-semibold">
                {String(milestonePos + 1).padStart(2, "0")}
              </span>
              {" / "}
              {String(achievementsCarouselData.length).padStart(2, "0")}
            </div>

            <h4 className="text-2xl font-display font-bold text-zinc-900 tracking-tight leading-tight text-balance">
              {activeItem.title}
            </h4>

            <div className="mt-3 flex items-center justify-center">
              <a
                href={`/achievements/${activeItem.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectAchievement(activeItem.slug);
                }}
                className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-[#5E35B1] hover:text-[#3D2887] transition-colors"
              >
                <span>View milestone</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   DESKTOP & TABLET ONLY (>= 768px): Vertical Scroll-Driven Stacked Deck
   ============================================================================ */
const MILESTONE_AURAS = [
  "radial-gradient(circle at 74% 48%, rgba(217, 119, 6, 0.14), transparent 52%), radial-gradient(circle at 18% 72%, rgba(94, 53, 177, 0.12), transparent 55%)",
  "radial-gradient(circle at 74% 48%, rgba(37, 99, 235, 0.14), transparent 52%), radial-gradient(circle at 18% 28%, rgba(94, 53, 177, 0.11), transparent 55%)",
  "radial-gradient(circle at 74% 48%, rgba(14, 165, 233, 0.14), transparent 52%), radial-gradient(circle at 22% 72%, rgba(249, 115, 22, 0.11), transparent 55%)",
  "radial-gradient(circle at 74% 48%, rgba(16, 185, 129, 0.14), transparent 52%), radial-gradient(circle at 18% 30%, rgba(217, 119, 6, 0.11), transparent 55%)",
  "radial-gradient(circle at 74% 48%, rgba(225, 29, 72, 0.13), transparent 52%), radial-gradient(circle at 20% 72%, rgba(94, 53, 177, 0.13), transparent 55%)",
];

function DesktopAchievementStack() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const outerRingRef = useRef<SVGSVGElement>(null);
  const innerRingRef = useRef<SVGSVGElement>(null);
  const progressBarRef = useRef<HTMLSpanElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const count = achievementsCarouselData.length;
  const maxStep = Math.max(1, count - 1);

  useEffect(() => {
    const containerEl = scrollContainerRef.current;
    if (!containerEl) return;

    const applyScrollDeckProgress = (rawProgress: number) => {
      const progress = Math.max(0, Math.min(1, rawProgress));
      const scaled = progress * maxStep;
      const k = Math.min(maxStep - 1, Math.floor(scaled));
      const localP = scaled - k;

      cardRefs.current.forEach((cardEl, idx) => {
        if (!cardEl) return;
        const tilt = DESKTOP_CARD_TILTS[idx % DESKTOP_CARD_TILTS.length];
        let xPercent = 0;
        let scale = 1;
        let zIndex = count - idx;

        if (idx < k) {
          xPercent = 0;
          zIndex = 1 + idx;
        } else if (idx === k) {
          if (localP < 0.5) {
            const pOut = easeInOutQuad(localP * 2);
            xPercent = pOut * 108;
            scale = 1 - 0.03 * pOut;
            zIndex = 20;
          } else {
            const pBack = easeInOutQuad((localP - 0.5) * 2);
            xPercent = (1 - pBack) * 108;
            scale = 1 - 0.03 * (1 - pBack);
            zIndex = 1 + k;
          }
        } else {
          xPercent = 0;
          zIndex = 15 - (idx - (k + 1));
        }

        cardEl.style.transform = `translate3d(${xPercent}%, 0, 0) rotate(${tilt}deg) scale(${scale})`;
        cardEl.style.zIndex = String(zIndex);
      });

      if (outerRingRef.current) {
        outerRingRef.current.style.transform = `rotate(${progress * 200}deg)`;
      }
      if (innerRingRef.current) {
        innerRingRef.current.style.transform = `rotate(${-progress * 150}deg)`;
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleY(${Math.max(0.06, progress)})`;
      }

      const nextActive = localP >= 0.5 ? Math.min(count - 1, k + 1) : k;
      setActiveIndex((prev) => (prev === nextActive ? prev : nextActive));
    };

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      applyScrollDeckProgress(0);

      const progressProxy = { value: 0 };
      const tween = gsap.to(progressProxy, {
        value: 1,
        ease: "none",
        scrollTrigger: {
          trigger: containerEl,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.15,
          refreshPriority: -1,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          applyScrollDeckProgress(progressProxy.value);
        },
      });

      scrollTriggerRef.current = tween.scrollTrigger ?? null;

      return () => {
        scrollTriggerRef.current = null;
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    mm.add("(min-width: 768px) and (prefers-reduced-motion: reduce)", () => {
      applyScrollDeckProgress(0);
    });

    return () => {
      mm.revert();
    };
  }, [count, maxStep]);

  const handleJumpToMilestone = (idx: number) => {
    const st = scrollTriggerRef.current;
    if (st) {
      const targetY = st.start + (idx / maxStep) * (st.end - st.start);
      window.scrollTo({ top: targetY, behavior: "smooth" });
      return;
    }
    setActiveIndex(idx);
  };

  const activeAchievement =
    achievementsCarouselData[activeIndex] ?? achievementsCarouselData[0];

  return (
    <div ref={scrollContainerRef} className="ach-desktop-stack-only">
      {/* Scrolling Architectural Background (physically scrolls with vertical page motion) */}
      <div className="ach-desktop-parallax-canvas" aria-hidden="true">
        <div className="ach-grid-overlay" />

        {[10, 32, 54, 76].map((topPct, bandIdx) => (
          <div
            key={topPct}
            className="ach-scroll-band"
            style={{ top: `${topPct}%` }}
          >
            <svg
              width="260"
              height="260"
              viewBox="0 0 260 260"
              className="text-[#5E35B1]/15 shrink-0"
              style={{ transform: `rotate(${bandIdx * 28}deg)` }}
            >
              <circle cx="130" cy="130" r="108" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="6 8" />
              <circle cx="130" cy="130" r="68" fill="none" stroke="currentColor" strokeWidth="1" />
              <path d="M130 8 V38 M130 222 V252 M8 130 H38 M222 130 H252" stroke="currentColor" strokeWidth="1.2" />
            </svg>

            <svg
              width="340"
              height="220"
              viewBox="0 0 340 220"
              className="text-zinc-400/25 shrink-0"
            >
              <path
                d="M10 180 Q 120 30 330 90"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeDasharray="4 6"
              />
              <circle cx="10" cy="180" r="4" fill="#5E35B1" fillOpacity="0.3" />
              <circle cx="170" cy="96" r="6" fill="none" stroke="#5E35B1" strokeOpacity="0.35" strokeWidth="1.5" />
              <circle cx="330" cy="90" r="4" fill="#5E35B1" fillOpacity="0.3" />
            </svg>
          </div>
        ))}
      </div>

      <div className="ach-desktop-sticky">
        {/* Dynamic milestone color aura */}
        <div
          className="ach-ambient-aura"
          aria-hidden="true"
          style={{
            background: MILESTONE_AURAS[activeIndex % MILESTONE_AURAS.length],
          }}
        />

        <div className="ach-desktop-grid">
          {/* Left Inline Details + Vertical Scroll Progress Rail */}
          <div className="relative z-20 flex items-start gap-5">
            {/* Vertical Scroll Progress Track */}
            <div
              aria-hidden="true"
              className="hidden lg:flex flex-col items-center pt-1.5 shrink-0"
            >
              <div className="w-[3px] h-52 rounded-full bg-zinc-200/90 overflow-hidden">
                <span
                  ref={progressBarRef}
                  className="block w-full h-full bg-[#5E35B1] rounded-full origin-top will-change-transform"
                  style={{ transform: "scaleY(0.06)" }}
                />
              </div>
            </div>

            <div className="text-left space-y-4 flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-500 tabular-nums">
                <span>
                  <span className="text-[#5E35B1] font-semibold">
                    {String(activeIndex + 1).padStart(2, "0")}
                  </span>
                  {" / "}
                  {String(count).padStart(2, "0")}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-sans font-semibold text-[#5E35B1]">
                  {activeAchievement.category}
                </span>
              </div>

              <h4 className="text-2xl lg:text-4xl font-display font-bold text-zinc-900 tracking-tight leading-tight text-balance">
                {activeAchievement.left_panel.header}
              </h4>

              <p className="text-sm lg:text-base text-zinc-600 leading-relaxed">
                {activeAchievement.left_panel.body}
              </p>

              <ul className="space-y-1.5 pt-1 border-t border-zinc-200/80">
                {activeAchievement.left_panel.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 pt-1.5 text-xs lg:text-sm text-zinc-800 leading-snug"
                  >
                    <Check className="w-4 h-4 text-[#5E35B1] shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-medium text-zinc-600">
                <span className="inline-flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-[#5E35B1] shrink-0" />
                  {activeAchievement.left_panel.organizer}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#5E35B1] shrink-0" />
                  {activeAchievement.left_panel.location}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                {activeAchievement.left_panel.link ? (
                  <a
                    href={activeAchievement.left_panel.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full bg-[#5E35B1] hover:bg-[#4A32A1] text-white text-xs lg:text-sm font-semibold transition-colors shadow-sm whitespace-nowrap shrink-0"
                  >
                    <span>{activeAchievement.left_panel.button_text}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 min-h-[40px] text-xs lg:text-sm font-semibold text-zinc-700">
                    <CheckCircle2 className="w-4 h-4 text-[#5E35B1] shrink-0" />
                    <span>{activeAchievement.left_panel.status_label ?? "Verified Milestone"}</span>
                  </span>
                )}

                <div className="flex items-center gap-2" aria-label="Achievement milestones">
                  {achievementsCarouselData.map((m, idx) => (
                    <button
                      key={m.project_id}
                      type="button"
                      onClick={() => handleJumpToMilestone(idx)}
                      aria-label={`Scroll to ${m.short_title}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === activeIndex ? "w-7 bg-[#5E35B1]" : "w-2 bg-zinc-300 hover:bg-zinc-400"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Vertical-Scroll Stacked Image Containers + Orbital Ring Halo */}
          <div className="ach-desktop-stage">
            <div className="ach-orbital-backdrop" aria-hidden="true">
              <svg
                ref={outerRingRef}
                viewBox="0 0 500 500"
                className="w-[460px] h-[460px] lg:w-[540px] lg:h-[540px] text-[#5E35B1]/20 will-change-transform"
              >
                <circle cx="250" cy="250" r="232" fill="none" stroke="currentColor" strokeWidth="1.25" strokeDasharray="8 10" />
                <circle cx="250" cy="22" r="5" fill="#5E35B1" fillOpacity="0.35" />
                <circle cx="478" cy="250" r="4" fill="#5E35B1" fillOpacity="0.28" />
                <circle cx="110" cy="436" r="4.5" fill="#5E35B1" fillOpacity="0.3" />
              </svg>
              <svg
                ref={innerRingRef}
                viewBox="0 0 500 500"
                className="absolute w-[390px] h-[390px] lg:w-[460px] lg:h-[460px] text-zinc-400/35 will-change-transform"
              >
                <circle cx="250" cy="250" r="205" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 9" />
                <path d="M45 250 A205 205 0 0 1 250 45" fill="none" stroke="#5E35B1" strokeOpacity="0.32" strokeWidth="2" />
              </svg>
            </div>

            <div className="ach-stack-gallery">
              {achievementsCarouselData.map((item, idx) => {
                const imgSrc =
                  item.right_panel?.stack_asset ??
                  item.right_panel?.visual_asset ??
                  item.preview_asset;
                const tilt = DESKTOP_CARD_TILTS[idx % DESKTOP_CARD_TILTS.length];
                return (
                  <button
                    key={item.project_id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => handleJumpToMilestone((idx + 1) % count)}
                    aria-label={`Show next milestone after ${item.short_title}`}
                    className="ach-stack-card"
                    style={{
                      transform: `translate3d(0%, 0, 0) rotate(${tilt}deg)`,
                      zIndex: count - idx,
                    }}
                  >
                    <div className="ach-stack-card-inner">
                      {imgSrc ? (
                        <img
                          src={imgSrc}
                          alt={item.short_title}
                          referrerPolicy="no-referrer"
                          loading="eager"
                          decoding="async"
                          style={{
                            objectPosition:
                              item.right_panel?.stack_object_position ?? "center",
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
                          <Award className="w-8 h-8 text-[#5E35B1] mb-2" />
                          <span className="text-xs font-semibold text-zinc-800">
                            {item.short_title}
                          </span>
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Achievements({
  onSelectAchievement,
}: {
  onSelectAchievement?: (slug: string) => void;
}) {
  useEffect(() => {
    achievementSphereItems.forEach((item) => preloadImage(item.image));
    achievementsCarouselData.forEach((item) =>
      preloadImage(item.right_panel?.visual_asset ?? item.preview_asset)
    );
  }, []);

  const handleSelect = (slug: string) => {
    if (onSelectAchievement) {
      onSelectAchievement(slug);
      return;
    }
    window.history.pushState({}, "", `/achievements/${slug}`);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  return (
    <section
      className="pt-24 md:pt-32 pb-12 md:pb-24 relative overflow-x-clip bg-zinc-50 border-t border-zinc-200"
      id="achievements"
    >
      {/* Background Style: curved_vector_wave matching current portfolio theme */}
      <div className="absolute inset-0 w-full h-full pointer-events-none opacity-50 select-none overflow-hidden flex flex-col">
        <svg
          className="absolute w-full top-0 text-zinc-200 drop-shadow-sm"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="currentColor"
            fillOpacity="1"
            d="M0,192L80,181.3C160,171,320,149,480,165.3C640,181,800,235,960,234.7C1120,235,1280,181,1360,154.7L1440,128L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z"
          />
        </svg>
        <div className="absolute w-full h-[500px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#5E35B1]/15 via-zinc-50/0 to-transparent left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 blur-[80px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-[10px] md:text-xs uppercase tracking-widest text-[#5E35B1] font-mono mb-4 font-bold">
            THE STATS
          </h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold text-zinc-900 tracking-tight">
            Milestones & Achievements
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
          {achievementsData.map((stat) => (
            <CountUpStat key={stat.id} data={stat} />
          ))}
        </div>
      </div>

      {/* Mobile Only (< 768px): 3D Fibonacci Globe */}
      <MobileAchievementSphere onSelectAchievement={handleSelect} />

      {/* Desktop & Tablet Only (>= 768px): Vertical Scroll-Driven Stacked Deck */}
      <DesktopAchievementStack />
    </section>
  );
}
