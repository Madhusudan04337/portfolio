import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, ChevronDown, ChevronUp } from "lucide-react";
import { certificationsData } from "../data";

gsap.registerPlugin(ScrollTrigger);

export function Certifications() {
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 320);
    return () => window.clearTimeout(id);
  }, [showAll]);

  const visibleCertifications = showAll
    ? certificationsData
    : certificationsData.slice(0, 3);

  return (
    <section
      id="certifications"
      className="py-24 px-6 bg-zinc-50 border-t border-zinc-200"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 md:mb-16 text-center">
          <h2 className="text-[10px] md:text-xs uppercase tracking-widest text-[#5E35B1] font-mono mb-4 font-bold">
            VERIFIED CREDENTIALS
          </h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold text-zinc-900 tracking-tight">
            Certifications & Credentials
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleCertifications.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, delay: Math.min(idx, 5) * 0.05 }}
                layout
                className="bg-white rounded-3xl p-6 border border-zinc-200 hover:border-[#5E35B1]/40 shadow-sm hover:shadow-lg transition-all flex flex-col h-full"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#5E35B1]/10 text-[#5E35B1] font-mono text-xs font-bold">
                    {cert.year}
                  </span>
                  <span className="text-xs font-medium text-zinc-500">
                    {cert.level}
                  </span>
                </div>

                <h4 className="text-lg font-display font-bold text-zinc-900 leading-snug mb-2">
                  {cert.title}
                </h4>

                <p className="text-sm text-zinc-500 mb-6">{cert.issuer}</p>

                <div className="mt-auto pt-4 border-t border-zinc-100">
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-full bg-zinc-100 hover:bg-[#5E35B1] text-zinc-800 hover:text-white transition-colors flex items-center justify-center gap-2 text-xs font-semibold"
                  >
                    <Award className="w-4 h-4 shrink-0" />
                    <span>View Credential</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {certificationsData.length > 3 && (
          <div className="mt-12 text-center">
            <motion.button
              layout
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-white border border-zinc-200 rounded-full text-zinc-800 text-sm font-semibold hover:bg-zinc-900 hover:text-white transition-colors shadow-sm active:scale-95 cursor-pointer"
            >
              {showAll ? (
                <>
                  <span>Show Less</span>
                  <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>View All Certifications</span>
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </motion.button>
          </div>
        )}
      </div>
    </section>
  );
}
