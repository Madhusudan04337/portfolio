import { motion, AnimatePresence } from "motion/react";
import { Home, User, Briefcase, Layers, MessageSquare } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const navItems = [
  { label: "Home", href: "#hero", icon: Home },
  { label: "About", href: "#about", icon: User },
  { label: "Experience", href: "#experience", icon: Briefcase },
  { label: "Projects", href: "#projects", icon: Layers },
  { label: "Contact", href: "#contact", icon: MessageSquare },
];

export function BottomNav({
  onNavigateHome,
}: {
  onNavigateHome?: (sectionId?: string) => void;
}) {
  const [activeTab, setActiveTab] = useState("#hero");
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      const sections = navItems.map((item) => item.href.substring(1));
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveTab(`#${section}`);
            break;
          }
        }
      }

      if (currentScrollY > lastScrollY.current && currentScrollY > 120) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] md:hidden w-[90%] max-w-sm"
        >
          <nav className="bg-white/90 backdrop-blur-lg border border-zinc-200/80 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.12)] px-2 py-2 flex items-center justify-around">
            {navItems.map((item) => {
              const isActive = activeTab === item.href;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    setActiveTab(item.href);
                    if (onNavigateHome) {
                      e.preventDefault();
                      onNavigateHome(item.href.substring(1));
                    }
                  }}
                  className="relative p-3 flex items-center justify-center group"
                  aria-label={item.label}
                >
                  <item.icon
                    size={20}
                    className={`relative z-10 transition-colors duration-200 ${
                      isActive ? "text-white" : "text-zinc-500 group-hover:text-zinc-900"
                    }`}
                  />
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-[#5E35B1] rounded-full shadow-md shadow-[#5E35B1]/30"
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
