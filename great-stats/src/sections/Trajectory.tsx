import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import {
    ArrowRight,
    Code2,
    Rocket,
    CheckCircle2,
    Orbit,
    type LucideIcon,
} from "lucide-react";

import CollabScreenshot from "../assets/img/collab-dashboard.png";
import StartedCoding from "../assets/img/started-coding.png";
import TaskVOImage from "../assets/img/taskvo-concept.png";
import BiggerProjects from "../assets/img/bigger-projects.png";
import WhatsNext from "../assets/img/whats-next.png";
import TrajectoryBG from "../assets/img/trajectory.png"

type Milestone = {
    year: string;
    age: string;
    title: string;
    description: string;
    icon: LucideIcon;
    image?: string;
    color: "purple" | "cyan";
};

const milestones: Milestone[] = [
    {
        year: "2023",
        age: "Age 12",
        title: "Started Coding",
        description:
            "Built my first websites and discovered the joy of creating things with code.",
        icon: Code2,
        color: "purple",
        image: StartedCoding,
    },
    {
        year: "2024",
        age: "Age 13",
        title: "TaskVO",
        description:
            "Built an AI-powered productivity tool and started exploring real-world applications.",
        icon: CheckCircle2,
        color: "cyan",
        image: TaskVOImage,
    },
    {
        year: "2025",
        age: "Age 14",
        title: "Bigger Projects",
        description:
            "Expanded into full-stack development, APIs, and more ambitious applications.",
        icon: Rocket,
        color: "cyan",
        image: BiggerProjects,
    },
    {
        year: "2026",
        age: "Age 15",
        title: "Collab MVP",
        description:
            "Built a real-time collaboration platform using React, Django, and WebSockets.",
        icon: Code2,
        image: CollabScreenshot,
        color: "cyan",
    },
    {
        year: "∞",
        age: "Beyond",
        title: "What's Next?",
        description:
            "More projects, bigger ideas, and a future exploring AI, science, and space technology.",
        icon: Orbit,
        color: "purple",
        image: WhatsNext,
    },
];

const headingSequence = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.16 } },
};

const reveal = {
    hidden: { opacity: 0, y: 38 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

function Trajectory() {
    const reducedMotion = useReducedMotion();
    const timelineRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 0.8", "end 0.3"] });
    const lineScale = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
    return (
        <section
            id="trajectory"
            className="relative isolate overflow-hidden bg-void py-24"
        >
            <div
                className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center opacity-40"
                style={{ backgroundImage: `url(${TrajectoryBG})` }}
            />

            <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-void/80 via-transparent to-void/90" />
            <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">

                {/* Section header */}
                <motion.div variants={headingSequence} initial={reducedMotion ? "visible" : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="grid grid-cols-1 items-end gap-8 lg:grid-cols-2 lg:gap-16">
                    <motion.div variants={reveal}>
                        <h3 className="font-mono text-2xl font-bold text-starlight">
                            TRAJECTORY
                        </h3>

                        <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-electric sm:text-5xl lg:text-6xl xl:text-7xl">
                            THE JOURNEY
                            <span className="text-starlight">.</span>
                        </h2>
                    </motion.div>

                    <motion.div variants={reveal} className="flex flex-col gap-3">
                        <p className="max-w-md leading-relaxed text-muted">
                            A timeline of my growth. From my first "Hello World"
                            to building real-world applications. Still early —
                            but the journey's just getting started.
                        </p>

                    </motion.div>
                </motion.div>

                {/* Timeline */}
                <div ref={timelineRef} className="relative mx-auto mt-16 max-w-4xl">
                    {/* Single continuous timeline spine */}
                    <div aria-hidden="true" className="pointer-events-none absolute bottom-5 left-[77px] top-6 w-px bg-white/15 sm:left-[134px]" />
                    <motion.div aria-hidden="true" style={{ scaleY: reducedMotion ? 1 : lineScale, transformOrigin: "top" }} className="pointer-events-none absolute bottom-5 left-[77px] top-6 w-px bg-gradient-to-b from-orbital via-electric to-electric/40 shadow-[0_0_14px_rgba(103,232,249,0.6)] sm:left-[134px]" />

                    {milestones.map((milestone, index) => {
                        const Icon = milestone.icon;
                        const isPurple = milestone.color === "purple";

                        return (
                            <motion.div key={milestone.year} initial={reducedMotion ? "visible" : { opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.65, delay: Math.min(index * 0.05, 0.2), ease: "easeOut" }} className="grid grid-cols-[55px_20px_minmax(0,1fr)] gap-3 pb-5 sm:grid-cols-[100px_28px_minmax(0,1fr)] sm:gap-5">

                                {/* Year */}
                                <div className="pt-5">
                                    <h3
                                        className={`font-mono text-lg font-bold sm:text-2xl ${isPurple ? "text-orbital" : "text-electric" }`}
                                    >
                                        {milestone.year}
                                    </h3>

                                    <p className="mt-1 font-mono text-xs text-muted sm:text-sm">
                                        {milestone.age}
                                    </p>
                                </div>

                                {/* Timeline line and dot */}
                                <div className="relative flex justify-center">

                                    {/* Glowing milestone dot */}
                                    <div
                                        className={`relative z-10 mt-6 flex h-5 w-5 items-center justify-center rounded-full border-2 bg-void shadow-[0_0_18px_rgba(103,232,249,0.25)] ${isPurple ? "border-orbital" : "border-electric" }`}
                                    >
                                        <div
                                            className={`h-2.5 w-2.5 rounded-full ${isPurple ? "bg-orbital" : "bg-electric" }`}
                                        />
                                    </div>
                                </div>

                                {/* Milestone card */}
                                <div
                                    className={`group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-surface/50 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 sm:min-h-[140px] sm:flex-row ${isPurple ? "border-orbital/25 hover:border-orbital/60" : "border-electric/20 hover:border-electric/50"}`}
                                >

                                    {/* Thumbnail */}
                                    <div className="relative flex h-28 shrink-0 items-center justify-center overflow-hidden border-b border-white/10 bg-void sm:h-auto sm:w-40 sm:border-b-0 sm:border-r">

                                        {milestone.image ? (
                                            <img
                                                src={milestone.image}
                                                alt={`${milestone.title} preview`}
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <>
                                                {/* Thumbnail background */}
                                                <div
                                                    className={`absolute inset-0 bg-gradient-to-br ${isPurple ? "from-orbital/30 via-void to-orbital/10" : "from-electric/20 via-void to-blue-900/30" }`}
                                                />

                                                {/* Ambient glow */}
                                                <div
                                                    className={`absolute h-24 w-24 rounded-full blur-3xl ${isPurple ? "bg-orbital/30" : "bg-electric/20" }`}
                                                />

                                                {/* Illustration */}
                                                <Icon
                                                    size={48}
                                                    strokeWidth={1.3}
                                                    className={`relative transition-transform duration-500 group-hover:scale-110 ${isPurple ? "text-orbital" : "text-electric" }`}
                                                />
                                            </>
                                        )}
                                    </div>

                                    {/* Text content */}
                                    <div className="relative flex flex-1 flex-col justify-center gap-2 p-5 sm:p-6">

                                        <h3
                                            className={`font-display text-xl font-bold ${milestone.year === "∞" ? "text-electric" : "text-starlight" }`}
                                        >
                                            {milestone.title}
                                        </h3>

                                        <p className="text-sm leading-relaxed text-muted">
                                            {milestone.description}
                                        </p>

                                    </div>

                                    {/* Subtle corner glow */}
                                    <div
                                        className={`pointer-events-none absolute -bottom-20 -right-20 h-40 w-40 rounded-full opacity-30 blur-3xl ${isPurple ? "bg-orbital/20" : "bg-electric/20" }`}
                                    />

                                </div>
                            </motion.div>
                        );
                    })}

                </div>
            </div>
        </section>
    );
}

export default Trajectory;
