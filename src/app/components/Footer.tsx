import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Twitter, Instagram, Youtube } from "lucide-react";

export function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.footer
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="bg-white border-t border-gray-100 py-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8 mb-8">
          {/* Brand */}
          <div className="flex flex-col gap-2 max-w-xs">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-white" stroke="currentColor" strokeWidth={2.5}>
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a10 10 0 0 0-6.88 17.28M12 2a10 10 0 0 1 6.88 17.28M12 22V12m0 0L6 7m6 5 6-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="text-gray-900 font-semibold text-[17px]">MundialPro</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium World Cup predictions platform for serious football fans.
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap gap-x-8 gap-y-2">
            {[
              { label: "Inicio", href: "#inicio" },
              { label: "Características", href: "#caracteristicas" },
              { label: "Cómo Funciona", href: "#como-funciona" },
              { label: "Ranking", href: "#ranking" },
              { label: "Salas", href: "#salas" },
            ].map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="text-gray-500 text-sm hover:text-gray-800 transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-gray-100">
          <p className="text-gray-400 text-xs">
            © 2025 MundialPro. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {[Twitter, Instagram, Youtube].map((Icon, i) => (
              <button key={i} className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer">
                <Icon size={18} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
