import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { MessageCircle, Mail, ArrowUpRight, ArrowRight, Check, Copy } from "lucide-react";
import TransmissionBg from "../assets/img/ConstructsBg.png";

const github = "https://github.com/Gr8-blip";
const twitter = "https://x.com/GreatTheCoder";
const discord = "gr8_cool359";
const email = "greatheboss989@gmail.com";


const Github = ({ size = 24, className = "" }) => (
    <svg
        xmlns="http://w3.org"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
);

const Twitter = ({ size = 24, className = "" }) => (
    <svg
        xmlns="http://w3.org"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
    >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);


const headingSequence = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.14 } },
};

const headingVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

function Transmission() {
    const [copied, setCopied] = useState(false);
    const reducedMotion = useReducedMotion();

    async function copyDiscord() {
        try {
            await navigator.clipboard.writeText(discord);
            setCopied(true);
        } catch (error) {
            console.error("Couldn't copy Discord username:", error);
            setCopied(false);
        }
    }

    return (
        <section id="transmission" className="relative isolate overflow-hidden bg-void py-24 lg:py-32">

            {/* Background */}
            <div className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center opacity-40" style={{ backgroundImage: `url(${TransmissionBg})` }} />
            <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-void/95 via-void/70 to-void/30" />
            <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-void/70 via-transparent to-void" />

            <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">

                {/* Header */}
                <motion.div variants={headingSequence} initial={reducedMotion ? "visible" : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="max-w-3xl">

                    <motion.p variants={headingVariants} className="mb-4 font-mono text-sm tracking-[0.3em] text-electric">
                        05 / TRANSMISSION
                    </motion.p>

                    <motion.h2 variants={headingVariants} className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-starlight sm:text-6xl lg:text-7xl">
                        LET'S
                        <br />
                        CONNECT<span className="text-electric">.</span>
                    </motion.h2>

                    <motion.p variants={headingVariants} className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-electric">
                        // SAME UNIVERSE. DIFFERENT ORBITS.
                    </motion.p>

                    <motion.p variants={headingVariants} className="mt-8 max-w-xl text-base leading-relaxed text-muted">
                        Have an idea worth exploring? A project worth building? Or a question that's been living rent-free in your brain? Send a transmission. I'm always up for a good conversation.
                    </motion.p>

                </motion.div>

                {/* Decorative transmission pulse */}
                <motion.div aria-hidden="true" initial={reducedMotion ? { opacity: 0.5, scaleX: 1 } : { opacity: 0, scaleX: 0.25 }} whileInView={{ opacity: 0.5, scaleX: 1 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 1.1, ease: "easeOut" }} className="pointer-events-none mt-10 h-px origin-left bg-gradient-to-r from-electric via-orbital/60 to-transparent shadow-[0_0_20px_rgba(103,232,249,0.55)]" />

                {/* Contact cards */}
                <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

                    {/* GitHub */}
                    <motion.div initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, ease: "easeOut", delay: 0 }} className="h-full">
                        <a href={github} target="_blank" rel="noopener noreferrer" className="group relative flex h-full min-h-[180px] flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-surface/40 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-orbital/50 hover:shadow-[0_15px_45px_rgba(167,139,250,0.12)]">

                            <div className="pointer-events-none absolute -bottom-16 -right-16 h-36 w-36 rounded-full bg-orbital/15 opacity-40 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />

                            <div className="relative flex items-start justify-between">
                                <Github size={30} className="text-starlight" />
                                <ArrowUpRight size={17} className="text-muted transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-orbital" />
                            </div>

                            <div className="relative">
                                <h3 className="font-display text-lg font-bold text-starlight">GitHub</h3>
                                <p className="mt-1 font-mono text-xs text-muted">@Gr8-blip</p>
                            </div>
                        </a>
                    </motion.div>

                    {/* X / Twitter */}
                    <motion.div initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, ease: "easeOut", delay: 0.1 }} className="h-full">
                        <a href={twitter} target="_blank" rel="noopener noreferrer" className="group relative flex h-full min-h-[180px] flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-surface/40 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-electric/50 hover:shadow-[0_15px_45px_rgba(103,232,249,0.12)]">

                            <div className="pointer-events-none absolute -bottom-16 -right-16 h-36 w-36 rounded-full bg-electric/15 opacity-40 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />

                            <div className="relative flex items-start justify-between">
                                <Twitter size={30} className="text-starlight" />
                                <ArrowUpRight size={17} className="text-muted transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-electric" />
                            </div>

                            <div className="relative">
                                <h3 className="font-display text-lg font-bold text-starlight">X (Twitter)</h3>
                                <p className="mt-1 font-mono text-xs text-muted">@GreatTheCoder</p>
                            </div>
                        </a>
                    </motion.div>

                    {/* Discord */}
                    <motion.div initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, ease: "easeOut", delay: 0.2 }} className="h-full">
                        <button type="button" onClick={copyDiscord} className="group relative flex h-full min-h-[180px] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-surface/40 p-5 text-left backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-orbital/50 hover:shadow-[0_15px_45px_rgba(167,139,250,0.12)]">

                            <div className="pointer-events-none absolute -bottom-16 -right-16 h-36 w-36 rounded-full bg-orbital/15 opacity-40 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />

                            <div className="relative flex items-start justify-between">
                                <MessageCircle size={30} className="text-starlight" />
                                {copied ? <Check size={17} className="text-electric" /> : <Copy size={17} className="text-muted transition-colors group-hover:text-orbital" />}
                            </div>

                            <div className="relative">
                                <h3 className="font-display text-lg font-bold text-starlight">Discord</h3>
                                <p className="mt-1 font-mono text-xs text-muted">{copied ? "Username copied!" : discord}</p>
                            </div>
                        </button>
                    </motion.div>

                    {/* Email */}
                    <motion.div initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, ease: "easeOut", delay: 0.3 }} className="h-full">
                        <a href={`mailto:${email}`} className="group relative flex h-full min-h-[180px] flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-surface/40 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-electric/50 hover:shadow-[0_15px_45px_rgba(103,232,249,0.12)]">

                            <div className="pointer-events-none absolute -bottom-16 -right-16 h-36 w-36 rounded-full bg-electric/15 opacity-40 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />

                            <div className="relative flex items-start justify-between">
                                <Mail size={30} className="text-starlight" />
                                <ArrowUpRight size={17} className="text-muted transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-electric" />
                            </div>

                            <div className="relative">
                                <h3 className="font-display text-lg font-bold text-starlight">Email</h3>
                                <p className="mt-1 flex items-center gap-2 font-mono text-xs text-electric">
                                    Let's talk <ArrowRight size={14} />
                                </p>
                            </div>
                        </a>
                    </motion.div>

                </div>

                {/* Footer */}
                <div className="mt-24 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-center sm:flex-row sm:text-left">
                    <p className="font-mono text-xs text-muted">
                        © {new Date().getFullYear()} ZYROK. BUILT WITH CURIOSITY.
                    </p>

                    <a href="#origin" className="font-mono text-xs text-electric transition-colors hover:text-starlight">
                        BACK TO ORIGIN ↑
                    </a>
                </div>

            </div>
        </section>
    );
}

export default Transmission;
