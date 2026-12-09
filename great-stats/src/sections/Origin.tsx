import {
    motion,
    useScroll,
    useTransform,
    useSpring,
    useReducedMotion
} from "motion/react";
import { useRef } from "react";

import { ArrowRight, Infinity, ArrowDown } from "lucide-react"
import NebulaBg from "../assets/img/nebula.png"
import OriginImg from '../assets/img/OriginImg.png'
import PlanetOrbit from '../assets/img/orbital-planet.png'

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.2,
        },
    },
};

const itemVariants = {
    hidden: {
        opacity: 1,
        y: 30,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            ease: "easeOut" as const,
        },
    },
};

const visualVariants = {
    hidden: {
        opacity: 0,
        y: 45,
        scale: 0.9,
        filter: "blur(12px)",
    },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        transition: {
            duration: 1.4,
            delay: 0.3,
            ease: "easeOut" as const,
        },
    },
};


function Origin() {
    const sectionRef = useRef<HTMLElement>(null);
    const prefersReducedMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end start"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 80,
        damping: 25,
        mass: 0.35,
    });

    // Background drifts downward
    const nebulaY = useTransform(smoothProgress, [0, 1], [0, 110]);

    // Text moves upward and fades away
    const textY = useTransform(smoothProgress, [0, 1], [0, -150]);
    const textOpacity = useTransform(smoothProgress, [0, 0.45, 0.85], [1, 1, 0]);

    const compositionY = useTransform(smoothProgress, [0, 1], [0, -220]);

    // Entire visual fades near the end
    const visualOpacity = useTransform(smoothProgress, [0, 0.7, 1], [1, 1, 0]);

    // Event horizon appears as Origin is ending
    const horizonOpacity = useTransform(
        smoothProgress,
        [0, 0.45, 0.7, 1],
        [0, 0, 1, 0]
    );

    const horizonScale = useTransform(
        smoothProgress,
        [0.4, 0.8],
        [0.4, 1]
    );

    return (
        <section ref={sectionRef} className="relative isolate min-h-screen flex flex-col bg-void" id="origin">
            <motion.div
                style={{
                    backgroundImage: `url(${NebulaBg})`,
                    y: prefersReducedMotion ? 0 : nebulaY,
                }}
                className="pointer-events-none absolute -inset-y-32 inset-x-0 -z-10 bg-cover bg-center opacity-50"
            />
            <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-void via-void/70 to-transparent" />

            {/* Navigation */}
            <nav className="flex items-center justify-between mx-auto w-full max-w-7xl px-6 lg:px-10 py-6">
                <div>
                    <h3 className="text-3xl font-bold text-orbital">G.</h3>
                </div>
                <ul className="hidden md:flex gap-6 lg:gap-10 text-starlight font-mono">
                    <a href="#origin">01</a>
                    <a href="#constructs">02</a>
                    <a href="#laboratory">03</a>
                    <a href="#trajectory">04</a>
                    <a href="#transmission">05</a>
                </ul>
            </nav>

            {/* Origin content */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 items-center mx-auto w-full max-w-7xl px-6 lg:px-10">
                <motion.div
                    style={{
                        y: prefersReducedMotion ? 0 : textY,
                        opacity: prefersReducedMotion ? 1 : textOpacity,
                    }}
                >
                    <motion.div
                        variants={containerVariants}
                        initial={prefersReducedMotion ? false : "hidden"}
                        animate="visible"
                        className="max-w-md flex flex-col gap-4 font-display"
                    >
                        <motion.p variants={itemVariants} className="text-starlight text-xl font-mono">
                            Hey, I'm
                        </motion.p>

                        <motion.h1 variants={itemVariants} className="text-7xl md:text-6xl font-bold text-starlight">
                            GREAT<span className="text-electric">.</span>
                        </motion.h1>
                        <motion.h2 variants={itemVariants} className="text-lg font-mono text-electric">
                            A FULL-STACK DEVELOPER
                            <span className="block text-muted">
                                AI ENTHUSIAST · FUTURE TECH INNOVATOR
                            </span>
                        </motion.h2>

                        <motion.p variants={itemVariants} className="text-starlight">
                            I love building projects that scare my brain (and occasionally everyone around me 😭).
                            From everyday projects to ideas that sound straight-up impossible, 
                            I'm building, experimenting, and turning wild "what-ifs" into reality.
                        </motion.p>


                        <motion.div variants={itemVariants} className="flex flex-col lg:flex-row gap-4 pt-4">
                            <div className="inline-block rounded-xl bg-gradient-to-r from-electric to-orbital p-[1px]">
                                <a
                                    href="#constructs"
                                    className="flex items-center gap-3 rounded-[11px] bg-void px-6 py-3 text-electric hover:bg-orbital hover:text-starlight transition-colors duration-300"
                                >
                                    Explore my universe
                                    <ArrowRight size={18} />
                                </a>
                            </div>

                            <span className="flex items-center gap-2 text-starlight/80 text-lg font-mono">
                                <ArrowDown size={20} /> Scroll to begin
                            </span>
                        </motion.div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                            <div className="flex flex-col gap-1">
                                <span className="text-3xl font-bold text-starlight">15</span>
                                <p className="font-mono text-xs tracking-wider text-muted">
                                    YEARS OLD
                                </p>
                            </div>

                            <div className="flex flex-col gap-1">
                                <span className="text-3xl font-bold text-starlight">3+</span>
                                <p className="font-mono text-xs tracking-wider text-muted">
                                    YEARS CODING
                                </p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-3xl font-bold text-starlight">10+</span>
                                <p className="font-mono text-xs tracking-wider text-muted">
                                    PROJECTS
                                </p>
                            </div>

                            <div className="flex flex-col gap-1">
                                <span className="text-3xl font-bold text-starlight"><Infinity size={35} /></span>
                                <p className="font-mono text-xs tracking-wider text-muted">
                                    IDEAS
                                </p>
                            </div>

                        </div>
                    </motion.div>
                </motion.div>


                {/* Visual area */}
                <div className="relative min-h-[420px] lg:min-h-[560px]">

                    {/* Center the entire composition */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">

                        {/* Scroll-driven fade */}
                        <motion.div
                            style={{
                                opacity: prefersReducedMotion ? 1 : visualOpacity,
                            }}
                        >

                            {/* Cinematic entrance */}
                            <motion.div
                                variants={visualVariants}
                                initial={prefersReducedMotion ? false : "hidden"}
                                animate="visible"
                            >
                                {/* Shared parallax movement */}
                                <motion.div
                                    style={{ y: prefersReducedMotion ? 0 : compositionY }}
                                >
                                    {/* Continuous floating */}
                                    <div className="relative motion-safe:animate-float w-72 sm:w-80 lg:w-[34rem]">

                                        {/* Planet */}
                                        <img
                                            src={PlanetOrbit}
                                            alt=""
                                            aria-hidden="true"
                                            className="absolute top-[43%] left-[45%] z-0 w-full -translate-x-1/2 -translate-y-1/2"
                                        />

                                        {/* Character */}
                                        <img
                                            src={OriginImg}
                                            alt="Anime-style developer portrait"
                                            className="relative z-10 mx-auto h-auto w-[82%]"
                                            style={{
                                                maskImage: "linear-gradient(to bottom, black 0%, black 65%, transparent 100%)",
                                                WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 65%, transparent 100%)",
                                            }}
                                        />

                                    </div>
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>

            </div>

            {/* Bottom atmospheric fade */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-40 bg-gradient-to-b from-transparent via-void/60 to-void" />

            {/* Event horizon */}
            <motion.div
                aria-hidden="true"
                style={{
                    opacity: prefersReducedMotion ? 0 : horizonOpacity,
                    scaleX: prefersReducedMotion ? 1 : horizonScale,
                }}
                className="pointer-events-none absolute inset-x-0 bottom-6 z-30 mx-auto h-24 w-[85%]"
            >
                {/* Diffused glow */}
                <div className="absolute inset-x-0 top-1/2 h-16 -translate-y-1/2 rounded-full bg-electric/30 blur-3xl" />

                {/* Bright horizon line */}
                <div className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-transparent via-electric to-transparent shadow-[0_0_30px_rgba(103,232,249,0.8)]" />
            </motion.div>
        </section >
    )
}


export default Origin