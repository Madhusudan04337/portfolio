import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect } from "react";
import { Github, Linkedin } from "lucide-react";
import { heroData } from "../data";
import profileImg from "../assets/profile.webp";
import resumePdf from "../assets/Madhusudan_cv_7719.pdf";

const ease = [0.4, 0, 0.2, 1] as const;

export function Hero() {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const animation = animate(count, heroData.dataIncrementTarget, {
      duration: 1,
      delay: 1.2,
      ease: ease
    });
    return animation.stop;
  }, [count]);

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center pt-20 md:pt-32 pb-20 px-6 bg-[#FAFAFA] overflow-hidden" id="hero">
      {/* Architectural Background Canvas: Soft Mesh + Radial Grid + Rotating Orbital System */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
        {/* Subtle Architectural Grid fading toward edges */}
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(74, 50, 161, 0.16) 1px, transparent 0), linear-gradient(rgba(74, 50, 161, 0.038) 1px, transparent 1px), linear-gradient(90deg, rgba(74, 50, 161, 0.038) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 80% at 58% 48%, black 35%, transparent 100%)",
            maskImage:
              "radial-gradient(ellipse 85% 80% at 58% 48%, black 35%, transparent 100%)",
          }}
        />

        {/* Ambient Drifting Teal & Violet Color Washes */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, 32, -18, 0],
                  y: [0, -24, 16, 0],
                  scale: [1, 1.08, 0.96, 1],
                }
          }
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[4%] top-[14%] w-[360px] h-[360px] md:w-[540px] md:h-[540px] rounded-full bg-[#4A32A1]/[0.075] blur-[95px] will-change-transform"
        />

        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, -26, 20, 0],
                  y: [0, 22, -14, 0],
                  scale: [1, 1.1, 0.94, 1],
                }
          }
          transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[10%] bottom-[6%] w-[300px] h-[300px] md:w-[460px] md:h-[460px] rounded-full bg-[#7CE1D4]/25 blur-[95px] will-change-transform"
        />

        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, 20, -12, 0],
                  y: [0, -16, 14, 0],
                }
          }
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="hidden md:block absolute left-[-6%] top-[24%] w-[340px] h-[340px] rounded-full bg-[#F16E00]/[0.045] blur-[100px] will-change-transform"
        />

        {/* Precision Orbital Astrolabe Stage Centered Behind Portrait Side */}
        <div className="absolute right-1/2 translate-x-1/2 lg:translate-x-0 lg:right-[3%] xl:right-[7%] top-[56%] lg:top-1/2 -translate-y-1/2 w-[360px] h-[360px] sm:w-[480px] sm:h-[480px] lg:w-[640px] lg:h-[640px] flex items-center justify-center">
          {/* Outer Dashed Orbital Ring + Orbiting Nodes */}
          <motion.svg
            viewBox="0 0 640 640"
            className="w-full h-full will-change-transform"
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 54, repeat: Infinity, ease: "linear" }}
          >
            <circle
              cx="320"
              cy="320"
              r="298"
              fill="none"
              stroke="#4A32A1"
              strokeOpacity="0.14"
              strokeWidth="1.25"
              strokeDasharray="6 10"
            />
            <path
              d="M 110 110 A 298 298 0 0 1 495 78"
              fill="none"
              stroke="#4A32A1"
              strokeOpacity="0.32"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="495" cy="78" r="5" fill="#4A32A1" fillOpacity="0.55" />
            <circle cx="110" cy="530" r="4.5" fill="#56C6BC" fillOpacity="0.7" />
            <circle cx="614" cy="368" r="3.5" fill="#F16E00" fillOpacity="0.6" />
          </motion.svg>

          {/* Counter-Rotating Middle Architectural Ring */}
          <motion.svg
            viewBox="0 0 500 500"
            className="absolute w-[78%] h-[78%] will-change-transform"
            animate={prefersReducedMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            <circle
              cx="250"
              cy="250"
              r="230"
              fill="none"
              stroke="#18181B"
              strokeOpacity="0.08"
              strokeWidth="1"
              strokeDasharray="3 9"
            />
            <path
              d="M 250 20 A 230 230 0 0 1 465 328"
              fill="none"
              stroke="#56C6BC"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="250" cy="20" r="4" fill="#56C6BC" fillOpacity="0.85" />
            <circle cx="62" cy="382" r="4" fill="#4A32A1" fillOpacity="0.4" />
          </motion.svg>

          {/* Inner Subtle Wireframe Rounded Frame */}
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    rotate: [12, 24, 6, 12],
                    scale: [1, 1.03, 0.98, 1],
                  }
            }
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[58%] h-[58%] rounded-[48px] border border-[#4A32A1]/[0.14] will-change-transform"
          />
        </div>

        {/* Minimal Floating Geometric Particles */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -14, 0], x: [0, 10, 0], rotate: [0, 45, 0] }
          }
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="hidden md:flex absolute left-[8%] top-[20%] w-6 h-6 items-center justify-center text-[#4A32A1]/30 will-change-transform"
        >
          <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.75">
            <path d="M12 3v18M3 12h18" />
          </svg>
        </motion.div>

        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, 16, 0], x: [0, -12, 0] }
          }
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="hidden sm:block absolute left-[44%] top-[16%] w-3 h-3 rounded-full border-2 border-[#56C6BC]/60 will-change-transform"
        />

        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -18, 0], rotate: [0, 180, 360] }
          }
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="hidden sm:block absolute left-[38%] bottom-[14%] w-4 h-4 rounded-[4px] border border-[#F16E00]/45 will-change-transform"
        />
      </div>

      {/* Grainy Noise Texture Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.025] z-[1] bg-noise-pattern" />


      <div className="w-full max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center relative z-10">

        {/* Left Side: Typography */}
        <div className="space-y-6 md:space-y-8 text-center lg:text-left max-w-xl mx-auto lg:mx-0 pt-4 md:pt-8 lg:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight text-zinc-900 leading-[1.1] mb-3">
              {heroData.title}
            </h1>
            <p className="text-[#5E35B1] font-mono text-xs md:text-sm font-semibold uppercase tracking-widest mb-5">
              {heroData.role}
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="text-zinc-600 text-base md:text-lg leading-relaxed max-w-lg"
          >
            {heroData.goal}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="pt-2 md:pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4"
          >
            <a
              href={resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#4A32A1] hover:bg-[#3D2887] text-white px-7 py-2.5 md:py-3 rounded-[8px] font-medium transition-colors shadow-lg shadow-purple-900/20 text-center text-base"
            >
              View Resume
            </a>

            <div className="flex items-center gap-3">
              <a
                href="https://github.com/Madhusudan04337"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg bg-zinc-50 border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-[#4A32A1] hover:text-white hover:border-[#4A32A1] hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                title="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/madhu-sudan-0006a429a/"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg bg-zinc-50 border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-[#0077b5] hover:text-white hover:border-[#0077b5] hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Portrait & Floating Cards */}
        <div className="relative flex justify-center mt-8 lg:mt-0 lg:justify-end w-full mx-auto max-w-[240px] xs:max-w-[280px] md:max-w-[320px] lg:max-w-[380px]">

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease }}
            className="relative w-full aspect-square bg-[#7CE1D4] rounded-3xl md:rounded-[40px] overflow-hidden shadow-xl"
          >
            {/* Inner teal graphic squares */}
            <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[#56C6BC]" />

            {/* Character Image */}
            <img
              src={profileImg}
              alt="Portrait"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[85%] h-auto max-h-[90%] object-cover object-bottom mix-blend-multiply drop-shadow-xl"
              style={{ filter: "brightness(1.05) contrast(1.05)" }}
            />
          </motion.div>

          {/* Floating UI Badges */}

          {/* Top Left Badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease }}
            className="absolute top-4 -left-4 sm:-left-12 md:top-10 md:-left-20 bg-white rounded-[12px] md:rounded-[18px] shadow-[0_12px_40px_rgb(0,0,0,0.08)] px-3 py-3 md:px-4 md:py-3 w-[120px] md:w-[200px] border border-zinc-100 z-20 flex flex-col items-start"
          >
            <div className="font-bold text-zinc-900 text-sm md:text-lg mb-1">{heroData.name}</div>
            <div className="text-[#5E35B1] font-semibold text-[10px] md:text-xs mb-2 md:mb-3 leading-tight uppercase tracking-wider">Python Specialist</div>

            <div className="w-full h-[1px] bg-zinc-100 mb-2 md:mb-3" />

            <div className="text-[9px] md:text-[10px] text-zinc-400 font-bold uppercase tracking-widest mb-1">Current Tech Stack:</div>
            <div className="font-bold text-zinc-900 text-xs md:text-sm leading-tight">JavaScript • React</div>
          </motion.div>

          {/* Floating Circle (Right) */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8, ease: "backOut" }}
            className="absolute top-[40%] -right-8 md:-right-12 -translate-y-1/2 bg-white rounded-full p-2.5 shadow-[0_12px_40px_rgb(0,0,0,0.08)] z-20 border border-zinc-100"
          >
            {/* Fake Donut Chart */}
            <div className="relative w-[50px] h-[50px] rounded-full border-[5px] border-orange-50">
              <div className="absolute inset-0 rounded-full border-[5px] border-[#F16E00] border-t-transparent border-r-transparent transform -rotate-[60deg]" />
            </div>
          </motion.div>

          {/* Bottom Right Badge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1, ease }}
            className="absolute bottom-10 -right-4 sm:-right-6 md:bottom-10 md:-right-12 bg-white rounded-full shadow-[0_12px_40px_rgb(0,0,0,0.08)] pl-4 pr-1.5 py-1.5 flex items-center justify-between gap-4 z-20 border border-zinc-100"
          >
            <span className="font-medium text-zinc-800 text-sm">{heroData.credentialsLabel || "Credentials Earned"}</span>
            <div className="bg-[#F16E00] text-white text-[12px] font-bold w-8 h-8 rounded-full flex items-center justify-center shrink-0">
              {heroData.credentialsCount || 0}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
