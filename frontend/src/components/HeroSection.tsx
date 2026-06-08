import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Trophy, Users, BarChart2, Target } from "lucide-react";

interface HeroSectionProps {
  onRegister: () => void;
  onRanking: () => void;
}

const SLIDES = [
  {
    prefix: "Predice. Compite.",
    highlight: "Domina.",
    subtitle:
      "La plataforma definitiva para predecir resultados del Mundial y escalar los rankings más competitivos.",
  },
  {
    prefix: "Compite en salas",
    highlight: "privadas.",
    subtitle:
      "Crea tu propio torneo privado, invita a amigos y demuestra quién tiene el mejor olfato futbolero.",
  },
  {
    prefix: "Acumula puntos.",
    highlight: "Sube al podio.",
    subtitle:
      "Cada predicción acertada te lleva más alto. Rankings en tiempo real, estadísticas detalladas y gloria mundial.",
  },
];

const STATS = [
  { icon: Users, value: "500+", label: "Usuarios Activos" },
  { icon: Target, value: "1,200+", label: "Predicciones Activas" },
  { icon: Trophy, value: "80+", label: "Salas Creadas" },
  { icon: BarChart2, value: "67%", label: "Precisión Promedio" },
];

// 🔥 TYPEWRITER + DELETE EFFECT
function useTypewriter(slides: typeof SLIDES) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = slides[slideIndex];
    const fullText = `${current.prefix} ${current.highlight}`;

    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      // escribir
      if (text.length < fullText.length) {
        timeout = setTimeout(() => {
          setText(fullText.slice(0, text.length + 1));
        }, 60);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 2000);
      }
    } else {
      // borrar
      if (text.length > 0) {
        timeout = setTimeout(() => {
          setText(fullText.slice(0, text.length - 1));
        }, 30);
      } else {
        setIsDeleting(false);
        setSlideIndex((prev) => (prev + 1) % slides.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, slideIndex, slides]);

  return { text, slideIndex };
}

export function HeroSection({
  onRegister,
  onRanking,
}: HeroSectionProps) {
  const { text, slideIndex } = useTypewriter(SLIDES);

  const slide = SLIDES[slideIndex];

  return (
    <section
      id="inicio"
      className="min-h-screen flex flex-col bg-white pt-16"
    >
      <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-20">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex items-center gap-2 text-xs text-gray-500 mb-6 tracking-widest uppercase"
        >
          <span>Mundial 2026 · Predicciones en Vivo</span>
        </motion.div>

        {/* HEADLINE TYPEWRITER */}
        <div className="text-center mb-4 min-h-[120px] sm:min-h-[96px] flex items-center justify-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight">
            {text}
            <span className="text-blue-600 animate-pulse">|</span>
          </h1>
        </div>

        {/* SUBTITLE */}
        <AnimatePresence mode="wait">
          <motion.p
            key={slideIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="text-gray-500 text-center max-w-xl text-base sm:text-lg mb-8 leading-relaxed"
          >
            {slide.subtitle}
          </motion.p>
        </AnimatePresence>

        {/* DOTS */}
        <div className="flex items-center gap-2 mb-10">
          {SLIDES.map((_, i) => (
            <div
              key={i}
              className={`rounded-full transition-all duration-300 ${
                i === slideIndex
                  ? "w-6 h-2 bg-blue-600"
                  : "w-2 h-2 bg-gray-300"
              }`}
            />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center gap-3"
        >
          <button
            onClick={onRegister}
            className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition-all duration-200 text-sm font-semibold hover:scale-105 active:scale-95"
          >
            Comienza a predecir <ArrowRight size={16} />
          </button>

          <button
            onClick={onRanking}
            className="flex items-center gap-2 text-gray-700 px-6 py-3 rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-200 text-sm font-semibold hover:scale-105 active:scale-95"
          >
            <Trophy size={16} className="text-yellow-500" />
            Ver ranking
          </button>
        </motion.div>
      </div>

      {/* STATS */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="border-t border-gray-100 bg-white"
      >
        <div className="max-w-5xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + i * 0.1, duration: 0.4 }}
              className="flex flex-col items-center gap-1"
            >
              <stat.icon size={20} className="text-blue-600 mb-1" />
              <span className="text-gray-900 font-bold text-xl">
                {stat.value}
              </span>
              <span className="text-gray-500 text-xs text-center">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}