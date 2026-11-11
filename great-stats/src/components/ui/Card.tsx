import type { ReactNode } from "react";

type CardProps = {
    children: ReactNode;
    className?: string;
}


function Card({ children, className = "" }: CardProps) {
    return (
        <div className={`relative rounded-2xl border border-white/15 bg-surface/25 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.25)] p-6 ${className}`}>
            {children}
        </div>
    )
}


export default Card;