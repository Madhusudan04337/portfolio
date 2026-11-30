import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, Code, Database, Globe, Layers, Sparkles } from "lucide-react";
import { aboutData } from "../data";

export function About() {
  return (
    <section
      id="about"
      className="py-20 md:py-28 px-6 bg-white relative overflow-x-clip border-t border-zinc-200"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5E35B1]/10 text-[#5E35B1] font-display text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{aboutData.kicker}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-[2.5rem] font-display font-bold text-zinc-900 tracking-tight leading-[1.2]">
            {aboutData.headline}
          </h2>

          <p className="text-zinc-600 text-base md:text-lg leading-relaxed">
            {aboutData.bodyText}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {aboutData.highlights.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 p-3.5 rounded-2xl bg-zinc-50 border border-zinc-200/80 text-zinc-800 text-sm font-medium"
              >
                <CheckCircle2 className="w-4 h-4 text-[#5E35B1] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="pt-3">
            <a
              href={aboutData.cta.href}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#4A32A1] hover:bg-[#3D2887] text-white text-sm font-semibold transition-colors shadow-sm group cursor-pointer"
            >
              <span>{aboutData.cta.text}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>

        {/* Right Clean Designer Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="rounded-3xl bg-zinc-50 border border-zinc-200 p-6 md:p-8 space-y-6 shadow-sm">
            <div className="pb-5 border-b border-zinc-200">
              <p className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Developer Profile</p>
              <h3 className="font-display font-bold text-xl text-zinc-900 mt-0.5">Madhusudan</h3>
            </div>

            <div className="space-y-4 text-sm text-zinc-700">
              <div className="flex items-center justify-between py-2 border-b border-zinc-100">
                <span className="flex items-center gap-2 text-zinc-500">
                  <Globe className="w-4 h-4 text-[#5E35B1]" />
                  Location
                </span>
                <span className="font-semibold text-zinc-900">Chennai, India</span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-zinc-100">
                <span className="flex items-center gap-2 text-zinc-500">
                  <Code className="w-4 h-4 text-[#5E35B1]" />
                  Primary Focus
                </span>
                <span className="font-semibold text-zinc-900">Full-Stack & Python</span>
              </div>

              <div className="flex items-center justify-between py-2">
                <span className="flex items-center gap-2 text-zinc-500">
                  <Database className="w-4 h-4 text-[#5E35B1]" />
                  Databases
                </span>
                <span className="font-semibold text-zinc-900">PostgreSQL · MySQL</span>
              </div>
            </div>

            <div className="pt-2">
              <div className="rounded-2xl bg-[#5E35B1]/5 p-4 border border-[#5E35B1]/15 flex items-center gap-3">
                <Layers className="w-5 h-5 text-[#5E35B1] shrink-0" />
                <p className="text-xs font-medium text-zinc-700 leading-snug">
                  Passionate about building responsive web applications with great user experience and robust backend architectures.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
