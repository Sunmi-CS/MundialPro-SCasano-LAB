import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";

const POINTS_CARDS = [
  {
    id: "exacto",
    bgFront: "bg-white",
    bgBack: "bg-orange-400",
    borderColor: "border-orange-200",
    iconBg: "bg-orange-100",
    iconColor: "text-orange-500",
    points: "+10",
    unit: "pts",
    title: "Resultado Exacto",
    desc: "Predice el marcador exacto del partido.",
    backDesc: "Adivinas el resultado final exacto del partido",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
  },
  {
    id: "ganador",
    bgFront: "bg-white",
    bgBack: "bg-blue-500",
    borderColor: "border-blue-200",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-500",
    points: "+4",
    unit: "pts",
    title: "Ganador Correcto",
    desc: "Aciertas al equipo ganador o empate.",
    backDesc: "Aciertas al ganador o predices el empate correctamente",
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
  },
  {
    id: "goles",
    bgFront: "bg-white",
    bgBack: "bg-green-500",
    borderColor: "border-green-200",
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    points: "+3",
    unit: "pts",
    title: "Diferencia de Goles",
    desc: "La diferencia de goles que predijiste es correcta aunque no sea el resultado exacto.",
    backDesc: "La diferencia de goles es exacta aunque no sea el marcador exacto",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
  },
  {
    id: "racha",
    bgFront: "bg-white",
    bgBack: "bg-red-500",
    borderColor: "border-red-200",
    iconBg: "bg-red-100",
    iconColor: "text-red-500",
    points: "+5",
    unit: "pts",
    title: "Racha de Aciertos",
    desc: "Bonus por aciertos consecutivos.",
    backDesc: "Bonus especial por predecir correctamente 3 o más partidos consecutivos",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    id: "anticipada",
    bgFront: "bg-white",
    bgBack: "bg-purple-500",
    borderColor: "border-purple-200",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    points: "+2",
    unit: "pts",
    title: "Predicción Anticipada",
    desc: "Predice más de 24 horas antes del partido.",
    backDesc: "Extra por predecir con más de 24 horas de anticipación al inicio del partido",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
];

function FlipCard({ card, index }: { card: typeof POINTS_CARDS[0]; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
      className="h-52"
      style={{ perspective: "1000px" }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      <div
        className="relative w-full h-full transition-transform duration-500"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front */}
        <div
          className={`absolute inset-0 rounded-2xl border ${card.borderColor} ${card.bgFront} p-5 flex flex-col items-center justify-center gap-3 shadow-sm`}
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className={`w-12 h-12 rounded-xl ${card.iconBg} flex items-center justify-center ${card.iconColor}`}>
            {card.icon}
          </div>
          <h3 className="text-gray-900 font-semibold text-sm text-center">{card.title}</h3>
          <p className="text-gray-400 text-xs text-center leading-snug line-clamp-2">{card.desc}</p>
          <span className="text-gray-400 text-xs mt-1">Ver puntos →</span>
        </div>

        {/* Back */}
        <div
          className={`absolute inset-0 rounded-2xl ${card.bgBack} p-5 flex flex-col items-center justify-center gap-2`}
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <span className="text-white text-5xl font-black">{card.points}</span>
          <span className="text-white/80 text-lg font-semibold">{card.unit}</span>
          <p className="text-white/90 text-xs text-center leading-snug mt-1 px-2">{card.backDesc}</p>
        </div>
      </div>
    </motion.div>
  );
}

export function PointsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-4"
        >
          <span className="text-xs font-semibold text-blue-600 tracking-widest uppercase mb-3 block">
            Sistema de Puntuación
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
            ¿Cómo se acumulan los puntos?
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base mb-2">
            Cada predicción cuenta. Cuanto más preciso seas, más puntos obtienes.
          </p>
          <p className="text-gray-400 text-sm">Pasa el cursor sobre cada tarjeta para ver los puntos</p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {POINTS_CARDS.map((card, i) => (
            <FlipCard key={card.id} card={card} index={i} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="text-center text-gray-400 text-xs mt-6"
        >
          Los puntos se multiplican por posición y se reflejan en tiempo real en el ranking global
        </motion.p>
      </div>
    </section>
  );
}
