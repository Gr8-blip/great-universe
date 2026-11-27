import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Bot, GraduationCap } from "lucide-react"
import { projects } from "../data/projects"
import ConstructsBg from "../assets/img/ConstructsBg.png"
import CollabScreenshot from "../assets/img/collab-dashboard.png"
import Card from "../components/ui/Card";

const projectCardStyles = [
    {
        icon: Bot,
        accent: "text-orbital",
        iconBox: "border-orbital/30 bg-orbital/10",
        border: "hover:border-orbital/50",
        glow: "bg-orbital/20",
    },
    {
        icon: GraduationCap,
        accent: "text-blue-400",
        iconBox: "border-blue-400/30 bg-blue-400/10",
        border: "hover:border-blue-400/50",
        glow: "bg-blue-500/20",
    },
];

const headingContainer = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.18,
        },
    },
};

const headingItem = {
    hidden: {
        opacity: 0,
        y: 45,
        filter: "blur(8px)",
    },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            duration: 0.8,
            ease: "easeOut" as const,
        },
    },
};

const featuredInfo = {
    hidden: {
        opacity: 0,
        y: 40,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: "easeOut" as const,
        },
    },
};

const featuredVisual = {
    hidden: {
        opacity: 0,
        x: 65,
        rotateY: -12,
        scale: 0.94,
    },
    visible: {
        opacity: 1,
        x: 0,
        rotateY: 0,
        scale: 1,
        transition: {
            duration: 1,
            delay: 0.25,
            ease: "easeOut" as const,
        },
    },
};

function Constructs() {
    const featuredProject = projects.find(
        (project) => project.featured
    );

    const regularProjects = projects.filter(
        (project) => !project.featured
    );

    const prefersReducedMotion = useReducedMotion();

    return (
        <section id="constructs" className="relative isolate overflow-hidden bg-void py-15">

            {/* Technical grid */}
            <div className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center opacity-40" style={{ backgroundImage: `url(${ConstructsBg})` }} />
            {/* Atmospheric transition from Origin */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-40 bg-gradient-to-b from-void via-void/70 to-transparent" />

            {/* Atmospheric glow */}
            <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-void via-transparent to-void/80" />

            <div className="mx-auto w-full max-w-7xl px-6 lg:px-10 py-6">
                <div>

                    <motion.div
                        variants={headingContainer}
                        initial={prefersReducedMotion ? false : "hidden"}
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.25 }}
                        className="relative z-20 grid grid-cols-1 items-end gap-8 lg:grid-cols-2 lg:gap-16"
                    >
                        <div>
                            <motion.h3 variants={headingItem} className="font-mono text-2xl font-bold text-starlight">
                                CONSTRUCTS
                            </motion.h3>

                            <motion.h2 variants={headingItem} className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-electric sm:text-5xl lg:text-6xl xl:text-7xl">
                                THINGS I'VE BUILT<span className="text-starlight">.</span>
                            </motion.h2>
                        </div>

                        <motion.div variants={featuredInfo} className="flex flex-col gap-3">
                            <p className="max-w-md leading-relaxed text-muted">
                                Here are some of the projects I've built. 
                                Most seemed impossible to past me, but somehow escaped my imagination and became real.
                                Of course, not every idea makes it this far. Some are still causing chaos in the Laboratory.
                            </p>

                            <div className="inline-block max-w-55 rounded-xl bg-gradient-to-r from-electric to-orbital p-[1px]">
                                <a href="#projects" className="group flex items-center gap-3 rounded-[11px] bg-void px-6 py-3 text-electric transition-colors duration-300 hover:bg-orbital hover:text-starlight">
                                    Explore the archive
                                    <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                                </a>
                            </div>
                        </motion.div>
                    </motion.div>



                    {/* Projects */}
                    <div className="mt-16 flex flex-col gap-6">
                        {featuredProject && (
                            <motion.div
                                initial={prefersReducedMotion ? false : "hidden"}
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                            >
                                <Card className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-8 items-center">
                                    <div className="flex flex-col gap-4">

                                        <h3 className="text-4xl font-bold text-starlight font-display">
                                            {featuredProject.title}
                                        </h3>

                                        <p className="text-muted">
                                            {featuredProject.description}
                                        </p>

                                        <ul className="flex flex-wrap gap-3">
                                            {featuredProject.technologies.map((technology) => (
                                                <li className="text-electric rounded-md border border-electric/20 bg-electric/10 px-3 py-1.5" key={technology}>{technology}</li>
                                            ))}
                                        </ul>

                                        <div className="flex gap-3">
                                            {/* 1. Render View Project if liveUrl exists */}
                                            {featuredProject.liveUrl && (
                                                <div className="rounded-xl bg-gradient-to-r from-electric to-orbital p-[1px] h-12">
                                                    <a
                                                        href={featuredProject.liveUrl}
                                                        className="flex items-center gap-3 rounded-[11px] bg-void px-6 h-11.5 text-electric hover:bg-orbital hover:text-starlight transition-colors duration-300"
                                                    >
                                                        VIEW PROJECT
                                                        <ArrowRight size={18} />
                                                    </a>
                                                </div>
                                            )}

                                            {/* 2. Render GitHub if github exists (regardless of liveUrl) */}
                                            {featuredProject.github && (
                                                <div className="rounded-xl bg-gradient-to-r from-electric to-orbital p-[1px] h-12">
                                                    <a
                                                        href={featuredProject.github}
                                                        target="_blank"
                                                        className="flex items-center gap-3 rounded-[11px] bg-void px-6 h-11.5 text-electric hover:bg-orbital hover:text-starlight transition-colors duration-300"
                                                    >
                                                        GITHUB
                                                    </a>
                                                </div>
                                            )}


                                        </div>
                                    </div>
                                    <div className="min-w-0" style={{ perspective: "1200px" }}>

                                        <motion.div variants={featuredVisual} className="relative min-w-0 py-6" style={{ transformOrigin: "left center" }}>

                                            {/* Layer 1: Ambient glow */}
                                            <div className="pointer-events-none absolute -inset-5 rounded-3xl bg-gradient-to-br from-electric/20 via-orbital/20 to-transparent blur-3xl" />

                                            {/* Layer 2: Gradient border */}
                                            <div className="relative rounded-2xl bg-gradient-to-br from-electric/60 via-white/10 to-orbital/50 p-[1px] shadow-[0_25px_70px_rgba(0,0,0,0.45)]">

                                                {/* Layer 3: Screenshot frame */}
                                                <div className="overflow-hidden rounded-[15px] bg-void">

                                                    {/* Browser toolbar */}
                                                    <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-3">
                                                        <span className="h-2 w-2 rounded-full bg-red-400" />
                                                        <span className="h-2 w-2 rounded-full bg-yellow-400" />
                                                        <span className="h-2 w-2 rounded-full bg-green-400" />

                                                        <span className="ml-auto font-mono text-xs text-muted">
                                                            COLLAB / DASHBOARD
                                                        </span>
                                                    </div>

                                                    {/* Project screenshot */}
                                                    <img
                                                        src={CollabScreenshot}
                                                        alt="Collab dashboard preview"
                                                        className="block h-auto w-full"
                                                    />

                                                </div>
                                            </div>
                                        </motion.div>
                                    </div>

                                </Card>
                            </motion.div>
                        )}


                        {/* Regular projects */}
                        <div
                            id="projects"
                            className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
                        >
                            {regularProjects.map((project, index) => {
                                const style = projectCardStyles[index % projectCardStyles.length];
                                const Icon = style.icon;
                                const projectUrl = project.liveUrl || project.github;

                                return (
                                    <motion.div
                                        key={project.id}
                                        initial={prefersReducedMotion ? false : { opacity: 0, y: 45, scale: 0.96 }}
                                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                        transition={{
                                            duration: 0.65,
                                            delay: Math.min(index * 0.1, 0.3),
                                            ease: "easeOut",
                                        }}
                                        className="h-full"
                                    >
                                        <Card key={project.id} className={`group relative flex min-h-[240px] flex-col gap-4 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.35)] ${style.border}`}>
                                            {/* Ambient corner glow */}
                                            <div className={`pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full blur-3xl opacity-40 transition-opacity duration-500 group-hover:opacity-80 ${style.glow}`} />

                                            {/* Header */}
                                            <div className="relative flex items-start justify-between">
                                                <div className="flex flex-col gap-3">
                                                    <span className={`font-mono text-xs ${style.accent}`}>
                                                        {String(index + 2).padStart(3, "0")}
                                                    </span>

                                                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg border ${style.iconBox}`}
                                                    >
                                                        <Icon
                                                            size={20}
                                                            className={style.accent}
                                                            aria-hidden="true"
                                                        />
                                                    </div>
                                                </div>

                                                {projectUrl && (
                                                    <a
                                                        href={projectUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        aria-label={`Open ${project.title}`}
                                                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted transition-all duration-300 hover:border-electric/40 hover:bg-electric/10 hover:text-electric"
                                                    >
                                                        <ArrowUpRight size={17} />
                                                    </a>
                                                )}
                                            </div>

                                            {/* Project details */}
                                            <div className="relative flex flex-1 flex-col gap-2">
                                                <h3 className="font-display text-xl font-bold text-starlight">
                                                    {project.title}
                                                </h3>

                                                <p className="text-sm leading-relaxed text-muted">
                                                    {project.description}
                                                </p>
                                            </div>

                                            {/* Technologies */}
                                            <ul className="relative flex flex-wrap gap-2">
                                                {project.technologies.map((technology) => (
                                                    <li
                                                        key={technology}
                                                        className="rounded-md border border-electric/20 bg-electric/10 px-2.5 py-1 font-mono text-[11px] text-electric">
                                                        {technology}
                                                    </li>
                                                ))}
                                            </ul>
                                        </Card>
                                    </motion.div>

                                );
                            })}
                        </div>

                    </div>

                </div>

            </div>
        </section>
    )
}

export default Constructs