import { motion, useReducedMotion } from "motion/react";
import Card from "../components/ui/Card";
import { experiments, type Experiment } from "../data/experiments";
import Hologram from "../assets/img/hologram.png";
import LabBackground from "../assets/img/laboratory.png";

import {
  BrainCircuit,
  Orbit,
  ScanEye,
  Atom,
  ArrowUpRight,
  ArrowRight,
  FlaskConical,
  type LucideIcon,
} from "lucide-react";

// Match each experiment to its icon
const experimentIcons: Record<string, LucideIcon> = {
  "AI/ML": BrainCircuit,
  SpaceTech: Orbit,
  cvision: ScanEye,
  maths_physics: Atom,
};

// Visual styles for each status
const statusStyles: Record<Experiment["status"], {
  icon: string;
  border: string;
  badge: string;
  arrow: string;
}> = {
  Experimenting: {
    icon: "text-orbital bg-orbital/10 border-orbital/30",
    border: "hover:border-orbital/40",
    badge: "text-orbital bg-orbital/10 border-orbital/20",
    arrow: "text-orbital",
  },
  Researching: {
    icon: "text-electric bg-electric/10 border-electric/30",
    border: "hover:border-electric/40",
    badge: "text-electric bg-electric/10 border-electric/20",
    arrow: "text-electric",
  },
  Prototyped: {
    icon: "text-cyan-400 bg-cyan-400/10 border-cyan-400/30",
    border: "hover:border-cyan-400/40",
    badge: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
    arrow: "text-cyan-400",
  },
  Learning: {
    icon: "text-pink-300 bg-pink-300/10 border-pink-300/30",
    border: "hover:border-pink-300/40",
    badge: "text-pink-300 bg-pink-300/10 border-pink-300/20",
    arrow: "text-pink-300",
  },
};

const headingSequence = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

function Laboratory() {
  const reducedMotion = useReducedMotion();
  return (
    <section
      id="laboratory"
      className="relative isolate overflow-hidden bg-void py-24"
    >
      {/* Background */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center opacity-40"
        style={{ backgroundImage: `url(${LabBackground})` }}
      />

      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-void/80 via-transparent to-void/90" />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-6 lg:px-10">

        {/* Heading and hologram */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <motion.div variants={headingSequence} initial={reducedMotion ? "visible" : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="flex flex-col gap-3">
            <motion.h3 variants={reveal} className="font-mono text-starlight">
              LABORATORY
            </motion.h3>

            <motion.h2 variants={reveal} className="font-display text-4xl font-bold text-electric sm:text-5xl lg:text-6xl">
              IDEAS IN EXPERIMENT
              <span className="text-starlight">.</span>
            </motion.h2>

            <motion.p variants={reveal} className="text-muted">
              A bunch of wild ideas, experiments, and concepts are cooking up here. 
              From exploring new tech and science to experimenting with what's possible, there's always something new to figure out.
              Some are still figuring out how to escape my imagination and become reality. 😭
            </motion.p>
          </motion.div>

          <motion.div initial={reducedMotion ? "visible" : { opacity: 0, scale: 0.84, y: 50 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1.1, ease: "easeOut" }} className="relative">
            <div className="pointer-events-none absolute inset-[20%] rounded-full bg-electric/10 blur-3xl" />
            <motion.div animate={reducedMotion ? undefined : { y: [0, -14, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }} className="relative">
              <img src={Hologram} alt="Futuristic holographic globe" className="w-full object-contain" />
            </motion.div>
          </motion.div>
        </div>

        {/* Experiment cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {experiments.map((experiment, index) => {
            const Icon = experimentIcons[experiment.id] ?? FlaskConical;
            const style = statusStyles[experiment.status];

            return (
              <motion.div key={experiment.id} initial={reducedMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.65, delay: Math.min(index * 0.1, 0.3), ease: "easeOut" }} className="h-full">
                <Card className={`group relative flex h-full min-h-[220px] flex-col gap-4 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_45px_rgba(0,0,0,0.35)] ${style.border}`}>
                  {/* Top row */}
                  <div className="flex items-start justify-between">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg border ${style.icon}`}>
                      <Icon size={20} />
                    </div>

                    <div className="rounded-md border border-white/10 p-1.5 text-muted">
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col gap-2">
                    <h3 className="font-display text-lg font-bold text-starlight">
                      {experiment.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-muted">
                      {experiment.description}
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between gap-2">
                    <span className={`rounded-md border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${style.badge}`}>
                      {experiment.status}
                    </span>

                    <ArrowRight
                      size={18}
                      aria-hidden="true"
                      className={`transition-transform duration-300 group-hover:translate-x-1 ${style.arrow}`}
                    />
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Laboratory;
