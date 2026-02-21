'use client';

import React from 'react';
import { Lock, FileSearch, UserCheck, Shield } from 'lucide-react';

// Helper component for the globe icon
const GlobeIcon = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <circle cx="12" cy="12" r="10" />
        <line x1="2" x2="22" y1="12" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
);

const Security: React.FC = () => {
    const points = [
        {
            icon: GlobeIcon,
            title: "Data stays in your control",
            desc: "Your data is stored in EU regions and never used to train public models."
        },
        {
            icon: FileSearch,
            title: "Explainability & Audit",
            desc: "Every answer can be traced back to specific documents, nodes, and relationships."
        },
        {
            icon: UserCheck,
            title: "Role-based access",
            desc: "Fine-grained permissions control which data the agent can see and actions it can execute."
        },
        {
            icon: Shield,
            title: "GDPR & EU AI Act",
            desc: "Designed to support data subject rights, logging, and risk management."
        }
    ];

    return (
        <section className="relative pt-16 md:pt-28 pb-24 md:pb-28 bg-background transition-colors duration-300 overflow-hidden">

            {/* Subtle Glow Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute left-0 top-1/3 w-[400px] h-[400px] bg-primary/5 blur-3xl rounded-full"></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-20 items-center">

                    {/* Left Content */}
                    <div>
                        <h2 className="text-4xl md:text-5xl font-extrabold mb-8 text-foreground tracking-tight">
                            Security and compliance by design
                        </h2>

                        <p className="text-muted-foreground text-lg md:text-xl mb-12 leading-relaxed max-w-xl">
                            We understand the rigorous requirements of European enterprises. TruSahAI is built from the ground up to ensure data sovereignty, transparency, and strict access control.
                        </p>

                        {/* Optional subtle divider */}
                        <div className="h-1 w-16 bg-primary rounded-full"></div>
                    </div>

                    {/* Right Grid */}
                    <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
                        {points.map((p, i) => (
                            <div
                                key={i}
                                className="group bg-card p-5 sm:p-6 md:p-8 rounded-xl md:rounded-2xl border border-border hover:border-primary/50 transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1 md:hover:-translate-y-2"
                            >
                                <p.icon className="h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 text-primary mb-4 sm:mb-5 md:mb-6 transition-transform duration-300 group-hover:scale-110" />

                                <h4 className="text-base sm:text-lg font-bold mb-2 sm:mb-3 text-foreground">
                                    {p.title}
                                </h4>

                                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                                    {p.desc}
                                </p>

                                <div className="mt-4 sm:mt-5 md:mt-6 h-1 w-0 bg-primary rounded-full transition-all duration-300 group-hover:w-8 md:group-hover:w-10"></div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Security;