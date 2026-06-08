import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { ArrowRight, Check } from "lucide-react";

interface CTASectionProps {
  onRegister: () => void;
  onLogin: () => void;
}

export function CTASection({ onRegister, onLogin }: CTASectionProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-semibold text-blue-600 tracking-widest uppercase mb-3 block">
            World Cup 2026 · Predice. Compite. Gana.
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-5 leading-tight">
            ¿Listo para <span className="text-blue-600">competir</span>?
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto text-base mb-8 leading-relaxed">
            Únete a miles de fanáticos, predice los resultados del Mundial y escala los rankings en salas privadas. Sin costo, sin límites.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6"
          >
            <button
              onClick={onRegister}
              className="flex items-center gap-2 bg-gray-900 text-white px-7 py-3.5 rounded-xl hover:bg-gray-800 transition-all duration-200 text-sm font-semibold cursor-pointer hover:scale-105 active:scale-95"
            >
              Regístrate gratis <ArrowRight size={16} />
            </button>
            <button
              onClick={onLogin}
              className="flex items-center gap-2 text-gray-600 px-7 py-3.5 rounded-xl border border-gray-200 hover:border-gray-300 hover:text-gray-900 transition-all duration-200 text-sm font-semibold cursor-pointer hover:scale-105 active:scale-95"
            >
              Ya tengo cuenta
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-4 text-xs text-gray-400"
          >
            {["Sin tarjeta de crédito", "100% gratuito", "Cancela cuando quieras"].map((item) => (
              <span key={item} className="flex items-center gap-1">
                <Check size={12} className="text-green-500" />
                {item}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
