import { motion } from "motion/react";
import { ArrowRight, Code2, Database, Layers, Terminal } from "lucide-react";
import { aboutData } from "../data";

export function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 bg-white relative overflow-x-clip border-t border-zinc-200"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 space-y-6"
        >
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#5E35B1]">
            WHO I AM
          </span>

          <h2 className="text-3xl md:text-5xl font-display font-bold text-zinc-900 tracking-tight leading-tight">
            {aboutData.headline}
          </h2>

          <p className="text-zinc-600 text-base md:text-lg leading-relaxed">
            {aboutData.bodyText}
          </p>

          <div className="space-y-3 pt-2">
            <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/80 flex items-center gap-3">
              <Code2 className="w-5 h-5 text-[#5E35B1] shrink-0" />
              <span className="text-xs md:text-sm font-mono text-zinc-700">
                {aboutData.context.focus}
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/80 flex items-center gap-3">
              <Database className="w-5 h-5 text-[#4A32A1] shrink-0" />
              <span className="text-xs md:text-sm font-mono text-zinc-700">
                {aboutData.context.background}
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/80 flex items-center gap-3">
              <Layers className="w-5 h-5 text-[#5E35B1] shrink-0" />
              <span className="text-xs md:text-sm font-mono text-zinc-700">
                {aboutData.context.milestone}
              </span>
            </div>
          </div>

          <div className="pt-2">
            <a
              href={aboutData.cta.href}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-900 hover:bg-[#4A32A1] text-white text-sm font-semibold transition-colors group"
            >
              <span>{aboutData.cta.text}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>

        {/* Right Developer Spec Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="lg:col-span-6"
        >
          <div className="rounded-3xl bg-zinc-50 border border-zinc-200 shadow-lg overflow-hidden">
            <div className="px-5 py-3.5 border-b border-zinc-200 bg-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>
              <span className="text-[11px] font-mono text-zinc-500">
                developer_profile.ts
              </span>
              <Terminal className="w-4 h-4 text-[#5E35B1]" />
            </div>

            <div className="p-6 md:p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white border border-zinc-200">
                  <p className="text-xs font-mono text-zinc-500">PRIMARY STACK</p>
                  <p className="text-base font-display font-bold text-zinc-900 mt-1">
                    MERN & Django
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-zinc-200">
                  <p className="text-xs font-mono text-zinc-500">BASE</p>
                  <p className="text-base font-display font-bold text-zinc-900 mt-1">
                    Chennai, IN
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-zinc-900 text-zinc-100 p-5 font-mono text-xs leading-relaxed space-y-1.5">
                <p className="text-zinc-400">const developer = &#123;</p>
                <p className="pl-4">
                  frontend: <span className="text-purple-300">"React · TypeScript · Tailwind"</span>,
                </p>
                <p className="pl-4">
                  backend: <span className="text-purple-300">"Node.js · Python · Django"</span>,
                </p>
                <p className="pl-4">
                  databases: <span className="text-purple-300">"PostgreSQL · MongoDB · MySQL"</span>,
                </p>
                <p className="pl-4">
                  mindset: <span className="text-emerald-300">"Clean Code & Reliable Architecture"</span>
                </p>
                <p className="text-zinc-400">&#125;;</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
