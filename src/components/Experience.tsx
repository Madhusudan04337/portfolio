import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Experience.css";
import { experienceData } from "../data";
import { ExternalLink, ChevronDown } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const [expandedId, setExpandedId] = useState<string | null>(
    experienceData[0]?.id ?? null
  );
  const timelineRef = useRef<HTMLDivElement>(null);
  const trackFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const containerEl = timelineRef.current;
    const fillEl = trackFillRef.current;
    if (!containerEl || !fillEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      fillEl.style.transform = "scaleY(1)";
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        fillEl,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerEl,
            start: "top 75%",
            end: "bottom 65%",
            scrub: 1.1,
            invalidateOnRefresh: true,
          },
        }
      );
    }, containerEl);

    return () => ctx.revert();
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
    window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);
  };

  return (
    <section
      className="exp-section py-24 px-6 border-t border-zinc-200"
      id="experience"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 relative z-10">
          <h2 className="text-[10px] md:text-xs uppercase tracking-widest text-[#5E35B1] font-mono mb-4 font-bold">
            MY JOURNEY
          </h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold text-zinc-900 tracking-tight">
            Professional Experience
          </h3>
        </div>

        <div ref={timelineRef} className="timeline-container">
          <div className="timeline-track" aria-hidden="true">
            <div ref={trackFillRef} className="timeline-track-fill" />
          </div>

          {experienceData.map((exp, idx) => {
            const isExpanded = expandedId === exp.id;
            const isOdd = idx % 2 === 0;

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="timeline-item"
              >
                <div className="timeline-dot" aria-hidden="true" />
                <div
                  className="timeline-content"
                  onClick={() => toggleExpand(exp.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleExpand(exp.id);
                    }
                  }}
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-mono text-[#5E35B1] font-semibold">
                      {exp.period}
                    </span>
                    <div
                      className={`flex items-center justify-between gap-2 ${
                        isOdd ? "md:flex-row-reverse" : ""
                      }`}
                    >
                      <h4 className="text-lg md:text-xl font-display font-bold text-zinc-900 leading-tight">
                        {exp.role}
                      </h4>
                      <ChevronDown
                        size={18}
                        className={`text-zinc-400 shrink-0 transition-transform duration-300 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                    <div
                      className={`flex items-center gap-2 ${
                        isOdd ? "md:justify-end" : ""
                      }`}
                    >
                      <span className="text-sm md:text-base font-medium text-zinc-600">
                        {exp.company}
                      </span>
                      {exp.certificateLink && (
                        <a
                          href={exp.certificateLink}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View ${exp.company} certificate`}
                          className="p-1 hover:bg-zinc-100 rounded-full transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-[#5E35B1]" />
                        </a>
                      )}
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden text-left"
                      >
                        <div className="pt-4 mt-4 border-t border-zinc-100">
                          <ul className="flex flex-col gap-2">
                            {exp.bullets.map((bullet, i) => (
                              <li
                                key={i}
                                className="text-sm text-zinc-600 leading-relaxed flex items-start gap-2.5"
                              >
                                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#5E35B1] shrink-0" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
