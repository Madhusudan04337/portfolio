import { motion } from "motion/react";
import { Code, Palette, Server, Database, Cloud, Sparkles } from "lucide-react";
import { skillsData } from "../data";

const iconMap: Record<string, React.ReactNode> = {
  code: <Code className="w-5 h-5 text-[#5E35B1]" />,
  palette: <Palette className="w-5 h-5 text-[#5E35B1]" />,
  sparkles: <Sparkles className="w-5 h-5 text-[#5E35B1]" />,
  server: <Server className="w-5 h-5 text-[#5E35B1]" />,
  database: <Database className="w-5 h-5 text-[#5E35B1]" />,
  cloud: <Cloud className="w-5 h-5 text-[#5E35B1]" />,
};

export function Skills() {
  return (
    <section
      className="py-24 px-6 bg-white border-t border-zinc-200"
      id="skills"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-[10px] md:text-xs uppercase tracking-widest text-[#5E35B1] font-mono mb-4 font-bold">
            TECH STACK
          </h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold text-zinc-900 tracking-tight">
            Core Competencies
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((category, idx) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="bg-zinc-50 rounded-3xl p-6 flex flex-col items-start border border-zinc-200 hover:border-[#5E35B1]/40 hover:shadow-md transition-all w-full"
            >
              <div className="flex items-center gap-3 mb-5 w-full">
                <div className="w-10 h-10 bg-[#5E35B1]/10 rounded-xl flex items-center justify-center shrink-0">
                  {iconMap[category.icon]}
                </div>
                <h4 className="font-display font-bold text-lg text-zinc-900">
                  {category.category}
                </h4>
              </div>

              <div className="flex flex-wrap gap-2 w-full">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-white border border-zinc-200 text-zinc-700 text-xs font-medium px-3 py-1.5 rounded-lg shadow-xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
