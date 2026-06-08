import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Trophy } from "lucide-react";

const PLAYERS = [
  {
    rank: 1,
    initials: "GK",
    name: "GolazoKing",
    points: 3840,
    avatarBg: "bg-blue-700",
    highlight: true,
    trophyColor: "text-yellow-500",
    borderColor: "border-yellow-300",
    shadowColor: "shadow-yellow-100",
    rankLabel: "1st place",
    rankColor: "text-yellow-500",
  },
  {
    rank: 2,
    initials: "PW",
    name: "PenaltyWiz",
    points: 3210,
    avatarBg: "bg-pink-600",
    highlight: false,
    trophyColor: "text-gray-400",
    borderColor: "border-gray-200",
    shadowColor: "shadow-gray-100",
    rankLabel: "2nd place",
    rankColor: "text-gray-400",
  },
  {
    rank: 3,
    initials: "OT",
    name: "OffsideTrap",
    points: 2755,
    avatarBg: "bg-green-600",
    highlight: false,
    trophyColor: "text-orange-400",
    borderColor: "border-orange-200",
    shadowColor: "shadow-orange-100",
    rankLabel: "3rd place",
    rankColor: "text-orange-400",
  },
];

export function LeaderboardSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="ranking" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold text-blue-600 tracking-widest uppercase mb-3 block">
            Top Players
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
            Global <span className="text-blue-600">Leaderboard</span>
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto text-base">
            The best predictors of the World Cup, ranked by total accumulated points.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {PLAYERS.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.55, ease: "easeOut" }}
              className={`rounded-2xl border ${p.borderColor} ${p.shadowColor} shadow-md p-6 flex flex-col items-center gap-3 ${p.highlight ? "ring-2 ring-yellow-300" : ""}`}
            >
              <span className={`text-xs font-semibold uppercase tracking-widest ${p.rankColor}`}>{p.rankLabel}</span>
              <div className={`w-16 h-16 rounded-full ${p.avatarBg} flex items-center justify-center text-white text-xl font-bold`}>
                {p.initials}
              </div>
              {p.rank === 1 && <Trophy size={20} className={p.trophyColor} />}
              <h3 className="text-gray-900 font-bold text-base">{p.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className={`text-3xl font-black ${p.highlight ? "text-yellow-500" : p.rankColor}`}>
                  {p.points.toLocaleString()}
                </span>
                <span className="text-gray-400 text-xs">pts</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
