import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Copy } from "lucide-react";

const ROOMS = [
  {
    id: 1,
    name: "La Scuderia",
    code: "SCU-4821",
    members: 4,
    avatars: ["MA", "LU", "RA", "NA"],
    colors: ["bg-red-500", "bg-yellow-400", "bg-blue-500", "bg-green-500"],
    top3: [
      { pos: 1, name: "Matteo", pts: 360 },
      { pos: 2, name: "Rafael", pts: 296 },
      { pos: 3, name: "Lucia", pts: 270 },
    ],
  },
  {
    id: 2,
    name: "Ultras del Gol",
    code: "ULT-7735",
    members: 3,
    avatars: ["CA", "VE", "IV"],
    colors: ["bg-green-600", "bg-green-400", "bg-blue-600"],
    top3: [
      { pos: 1, name: "Iván", pts: 412 },
      { pos: 2, name: "Carlos", pts: 398 },
      { pos: 3, name: "Juan", pts: 355 },
    ],
  },
  {
    id: 3,
    name: "Tactical Minds",
    code: "TAC-9205",
    members: 4,
    avatars: ["SO", "CM", "PR", "LC"],
    colors: ["bg-purple-500", "bg-orange-500", "bg-teal-500", "bg-pink-500"],
    top3: [
      { pos: 1, name: "Sophia", pts: 391 },
      { pos: 2, name: "Priya", pts: 477 },
      { pos: 3, name: "Omar", pts: 460 },
    ],
  },
  {
    id: 4,
    name: "Golden Boot",
    code: "GOL-1134",
    members: 2,
    avatars: ["HU", "EL"],
    colors: ["bg-yellow-500", "bg-indigo-500"],
    top3: [
      { pos: 1, name: "Hugo", pts: 504 },
      { pos: 2, name: "Elena", pts: 431 },
      { pos: 3, name: "Sara", pts: 388 },
    ],
  },
];

export function RoomsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const [page, setPage] = useState(0);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const visible = 3;
  const maxPage = ROOMS.length - visible;

  const prev = () => setPage((p) => Math.max(0, p - 1));
  const next = () => setPage((p) => Math.min(maxPage, p + 1));

  const shown = ROOMS.slice(page, page + visible);

  return (
    <section id="salas" className="py-24 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold text-blue-600 tracking-widest uppercase mb-3 block">
            Salas Competitivas
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
            Tu Arena de <br />
            <span className="text-blue-600">Batalla Privada</span>
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto text-base">
            Crea una sala, invita a tus rivales y lucha por la cima de tu propia tabla de clasificación privada cada jornada.
          </p>
        </motion.div>

        {/* Carousel Controls */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <button
            onClick={prev}
            disabled={page === 0}
            className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 disabled:opacity-30 hover:border-gray-300 hover:text-gray-700 transition-all cursor-pointer"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={next}
            disabled={page >= maxPage}
            className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white disabled:opacity-30 hover:bg-blue-700 transition-all cursor-pointer"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 overflow-hidden">
          {shown.map((room, i) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.45 }}
              className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-xs text-blue-600 font-semibold uppercase tracking-widest block mb-1">Sala Privada</span>
                  <h3 className="text-gray-900 font-bold text-base">{room.name}</h3>
                </div>
                <span className="flex items-center gap-1 bg-gray-100 text-gray-500 text-xs px-2 py-1 rounded-lg">
                  <svg viewBox="0 0 24 24" fill="none" className="w-3 h-3" stroke="currentColor" strokeWidth={2}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                  {room.members}
                </span>
              </div>

              {/* Avatars */}
              <div className="flex items-center gap-1 mb-4">
                {room.avatars.map((av, j) => (
                  <div
                    key={j}
                    className={`w-7 h-7 rounded-full ${room.colors[j]} flex items-center justify-center text-white text-xs font-bold border-2 border-white`}
                  >
                    {av}
                  </div>
                ))}
              </div>

              {/* CODE */}
              <div className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2 mb-4">
                <div>
                  <span className="text-xs text-gray-400 block">
                    Código
                  </span>
                  <span className="font-mono font-semibold">
                    {room.code}
                  </span>
                </div>

                <button
                  onClick={() => {
                    navigator.clipboard.writeText(room.code);
                    setCopiedId(room.id);

                    setTimeout(() => {
                      setCopiedId(null);
                    }, 1200);
                  }}
                  className="text-gray-500 hover:text-gray-700"
                >
                  {copiedId === room.id ? (
                    <span className="text-green-500 text-xs font-bold">
                      ✓
                    </span>
                  ) : (
                    <Copy size={14} />
                  )}
                </button>
              </div>

              {/* Top 3 */}
              <div>
                <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold block mb-2">Top 3</span>
                {room.top3.map((p) => (
                  <div key={p.pos} className="flex items-center justify-between py-1">
                    <div className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full bg-gray-100 text-gray-500 text-xs flex items-center justify-center font-semibold">
                        {p.pos}
                      </span>
                      <span className="text-gray-700 text-sm">{p.name}</span>
                    </div>
                    <span className="text-blue-600 text-sm font-semibold">{p.pts} pts</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
