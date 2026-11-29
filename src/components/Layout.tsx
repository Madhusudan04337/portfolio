import { motion, useScroll, useSpring } from "motion/react";
import { ReactNode, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BottomNav } from "./BottomNav";

gsap.registerPlugin(ScrollTrigger);

export function Layout({
  children,
  onNavigateHome,
}: {
  children: ReactNode;
  onNavigateHome?: (sectionId?: string) => void;
}) {
  const mainRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const mainEl = mainRef.current;
    if (!mainEl) return;

    let rafId = 0;
    let lastHeight = mainEl.scrollHeight;

    const scheduleRefresh = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    const observer = new ResizeObserver(() => {
      const nextHeight = mainEl.scrollHeight;
      if (Math.abs(nextHeight - lastHeight) > 2) {
        lastHeight = nextHeight;
        scheduleRefresh();
      }
    });

    observer.observe(mainEl);

    if (document.fonts?.ready) {
      document.fonts.ready.then(scheduleRefresh).catch(() => {});
    }

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId?: string
  ) => {
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome(sectionId);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-900 selection:bg-[#5E35B1]/20">
      {/* Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-zinc-200 z-50">
        <motion.div
          className="h-full bg-[#4A32A1] origin-left"
          style={{ scaleX: smoothProgress }}
        />
      </div>

      {/* Header */}
      <header className="hidden md:flex fixed top-0 left-0 right-0 z-40 px-6 py-4 md:px-12 justify-between items-center pointer-events-none">
        <motion.a
          href="/"
          onClick={(e) => handleNavClick(e, "hero")}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="pointer-events-auto flex items-center gap-2.5 bg-white/80 backdrop-blur-md px-3.5 py-2 rounded-full border border-zinc-200 shadow-sm cursor-pointer"
          aria-label="Go to homepage"
        >
          <div className="w-7 h-7 rounded-full overflow-hidden flex items-center justify-center bg-zinc-900 shrink-0 shadow-sm border border-zinc-200/50">
            <img src="/logo.webp" alt="MDK Logo" className="w-full h-full object-cover" />
          </div>
          <span className="font-display font-bold tracking-tight text-sm text-zinc-900">
            Madhusudan
          </span>
        </motion.a>

        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="pointer-events-auto hidden md:flex items-center gap-6 bg-white/80 backdrop-blur-md px-6 py-2.5 rounded-full border border-zinc-200 shadow-sm text-xs font-medium text-zinc-600"
        >
          <a
            href="#about"
            onClick={(e) => handleNavClick(e, "about")}
            className="hover:text-[#4A32A1] transition-colors"
          >
            About
          </a>
          <a
            href="#experience"
            onClick={(e) => handleNavClick(e, "experience")}
            className="hover:text-[#4A32A1] transition-colors"
          >
            Experience
          </a>
          <a
            href="#skills"
            onClick={(e) => handleNavClick(e, "skills")}
            className="hover:text-[#4A32A1] transition-colors"
          >
            Skills
          </a>
          <a
            href="#projects"
            onClick={(e) => handleNavClick(e, "projects")}
            className="hover:text-[#4A32A1] transition-colors"
          >
            Projects
          </a>
          <a
            href="#certifications"
            onClick={(e) => handleNavClick(e, "certifications")}
            className="hover:text-[#4A32A1] transition-colors"
          >
            Certifications
          </a>
          <a
            href="#achievements"
            onClick={(e) => handleNavClick(e, "achievements")}
            className="hover:text-[#4A32A1] transition-colors"
          >
            Achievements
          </a>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="bg-[#4A32A1] text-white px-4 py-1.5 rounded-full hover:bg-[#3D2887] transition-colors"
          >
            Let's talk
          </a>
        </motion.nav>
      </header>

      <main ref={mainRef} className="flex-1 pt-1">{children}</main>

      <footer className="bg-zinc-50 border-t border-zinc-200 py-8 px-6 pb-24 md:pb-8 text-center text-xs text-zinc-500">
        <p>© {new Date().getFullYear()} Madhusudan • Crafted in Chennai</p>
      </footer>

      <BottomNav onNavigateHome={onNavigateHome} />
    </div>
  );
}
