import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

const STEPS = [
  {
    num: "1",
    color: "bg-blue-100",
    iconColor: "text-blue-600",
    badgeColor: "bg-blue-600",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
    title: "Regístrate",
    desc: "Crea tu cuenta gratuita en segundos. Sin tarjeta de crédito requerida.",
  },
  {
    num: "2",
    color: "bg-red-100",
    iconColor: "text-red-500",
    badgeColor: "bg-red-500",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    title: "Haz predicciones",
    desc: "Analiza los partidos y envía tus predicciones antes de cada encuentro.",
  },
  {
    num: "3",
    color: "bg-green-100",
    iconColor: "text-green-600",
    badgeColor: "bg-green-600",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="w-6 h-6"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "Comparte con amigos",
    desc: "Crea salas privadas e invita a tus amigos para competir juntos.",
  },
  {
    num: "4",
    color: "bg-pink-100",
    iconColor: "text-pink-500",
    badgeColor: "bg-pink-500",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M4 22h16" />
        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2z" />
      </svg>
    ),
    title: "Gana premios",
    desc: "Acumula puntos, escala en el ranking y reclama tus recompensas.",
  },
];

function StepCard({ step, index }: { step: typeof STEPS[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.55, ease: "easeOut" }}
      className="bg-white border border-gray-100 rounded-2xl p-6 flex flex-col items-center text-center gap-3 shadow-sm hover:shadow-md transition-shadow duration-300 relative"
    >
      <span className={`absolute top-4 right-4 w-6 h-6 rounded-full ${step.badgeColor} text-white text-xs font-bold flex items-center justify-center`}>
        {step.num}
      </span>
      <div className={`w-14 h-14 rounded-2xl ${step.color} flex items-center justify-center ${step.iconColor}`}>
        {step.icon}
      </div>
      <h3 className="text-gray-900 font-semibold text-base mt-1">{step.title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
    </motion.div>
  );
}

export function HowItWorksSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="como-funciona" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold text-blue-600 tracking-widest uppercase mb-3 block">
            Cómo funciona
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
            Cuatro pasos para{" "}
            <span className="text-blue-600">dominar</span> el Mundial
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base">
            Comienza gratis, predice resultados, compite con amigos y reclama tu lugar en el ranking.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((s, i) => (
            <StepCard key={s.title} step={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
