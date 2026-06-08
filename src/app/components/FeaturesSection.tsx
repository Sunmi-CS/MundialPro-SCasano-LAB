import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

const FEATURES = [
  {
    color: "bg-red-100",
    iconColor: "text-red-500",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
    title: "Predice partidos",
    desc: "Anticipa resultados de todos los partidos del Mundial con precisión táctica.",
  },
  {
    color: "bg-green-100",
    iconColor: "text-green-500",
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
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: "Gana puntos",
    desc: "Sistema de puntuación inteligente que premia cada predicción acertada.",
  },
  {
    color: "bg-blue-100",
    iconColor: "text-blue-600",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "Crea salas privadas",
    desc: "Compite con amigos, colegas y fanáticos en torneos privados exclusivos.",
  },
  {
    color: "bg-yellow-100",
    iconColor: "text-yellow-500",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
    title: "Ranking en tiempo real",
    desc: "Tablas de clasificación dinámicas que se actualizan con cada resultado.",
  },
];

function FeatureCard({ feature, index }: { feature: typeof FEATURES[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.12, duration: 0.5, ease: "easeOut" }}
      className="bg-white border border-gray-100 rounded-2xl p-6 flex flex-col items-center text-center gap-3 shadow-sm hover:shadow-md transition-shadow duration-300"
    >
      <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center ${feature.iconColor}`}>
        {feature.icon}
      </div>
      <h3 className="text-gray-900 font-semibold text-base">{feature.title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
    </motion.div>
  );
}

export function FeaturesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="caracteristicas" className="py-24 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold text-blue-600 tracking-widest uppercase mb-3 block">
            Plataforma MundialPro
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
            Todo lo que necesitas para{" "}
            <span className="text-blue-600">dominar</span> el Mundial
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base">
            Herramientas inteligentes para predecir, competir y destacar en cada fase del torneo.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
