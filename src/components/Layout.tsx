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
      {/* Top Border Accent Line */}
      <div className="fixed top-0 left-0 right-0 h-[4px] bg-[#4A32A1] z-50 pointer-events-none" />

      {/* Header */}
      <header className="hidden md:flex fixed top-4 left-0 right-0 z-40 px-6 md:px-12 justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto w-full max-w-6xl bg-white/90 backdrop-blur-xl px-5 py-2.5 rounded-full border border-zinc-200/90 shadow-[0_10px_30px_rgba(0,0,0,0.06)] flex items-center justify-between gap-6"
        >
          {/* Logo & Name */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, "hero")}
            className="flex items-center gap-2.5 group cursor-pointer shrink-0"
            aria-label="Go to homepage"
          >
            <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center bg-zinc-900 shadow-sm border border-zinc-200/50 transition-transform group-hover:scale-105">
              <img src="/logo.webp" alt="MDK Logo" className="w-full h-full object-cover" />
            </div>
            <span className="font-display font-bold tracking-tight text-sm text-zinc-900 group-hover:text-[#4A32A1] transition-colors">
              Madhusudan
            </span>
          </a>

          {/* Navigation Links */}
          <nav className="flex items-center gap-6 text-xs font-semibold text-zinc-600">
            <a
              href="#about"
              onClick={(e) => handleNavClick(e, "about")}
              className="hover:text-[#4A32A1] transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#4A32A1] after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              About
            </a>
            <a
              href="#experience"
              onClick={(e) => handleNavClick(e, "experience")}
              className="hover:text-[#4A32A1] transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#4A32A1] after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              Experience
            </a>
            <a
              href="#skills"
              onClick={(e) => handleNavClick(e, "skills")}
              className="hover:text-[#4A32A1] transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#4A32A1] after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              Skills
            </a>
            <a
              href="#projects"
              onClick={(e) => handleNavClick(e, "projects")}
              className="hover:text-[#4A32A1] transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#4A32A1] after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              Projects
            </a>
            <a
              href="#certifications"
              onClick={(e) => handleNavClick(e, "certifications")}
              className="hover:text-[#4A32A1] transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#4A32A1] after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              Certifications
            </a>
            <a
              href="#achievements"
              onClick={(e) => handleNavClick(e, "achievements")}
              className="hover:text-[#4A32A1] transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#4A32A1] after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              Achievements
            </a>
          </nav>

          {/* Primary Action */}
          <div className="shrink-0">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-[#4A32A1] text-white text-xs font-semibold shadow-sm hover:bg-[#3D2887] transition-all duration-200 hover:shadow-md active:scale-95"
            >
              Let's talk
            </a>
          </div>
        </motion.div>
      </header>

      <main ref={mainRef} className="flex-1 pt-1">{children}</main>

      <footer className="bg-zinc-50 border-t border-zinc-200 py-6 px-6 pb-20 md:pb-8 text-center text-xs text-zinc-500">
        <p>© {new Date().getFullYear()} Madhusudan • Chennai, India</p>
      </footer>

      <BottomNav onNavigateHome={onNavigateHome} />
    </div>
  );
}
