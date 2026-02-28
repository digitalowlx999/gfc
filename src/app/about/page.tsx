import { motion } from "framer-motion";
import { Cpu, ShieldCheck, Zap, Globe } from "lucide-react";

export default function AboutPage() {
    return (
        <main className="min-h-screen py-20 px-6 max-w-4xl mx-auto space-y-16">
            <section className="text-center space-y-4">
                <h1 className="text-5xl font-bold tracking-tight">
                    The <span className="premium-gradient-text">Neural Advantage</span>
                </h1>
                <p className="text-muted text-lg">
                    GFC Universal is the global leader in high-fidelity gift card verification.
                </p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                    { title: "Neural Linkage", desc: "Our proprietary AI creates a direct handshake with merchant databases for 99.9% accuracy.", icon: Cpu },
                    { title: "Military Grade", desc: "Every packet is wrapped in 2048-bit RSA encryption before transmission.", icon: ShieldCheck },
                    { title: "Instant Velocity", desc: "Verification completes in under 4 seconds via our worldwide edge nodes.", icon: Zap },
                    { title: "Global Mesh", desc: "Supporting over 200+ currencies and 5,000+ localized merchant endpoints.", icon: Globe },
                ].map((feat, i) => (
                    <div key={i} className="glass-card p-8 rounded-3xl space-y-4 border-foreground/5">
                        <div className="w-12 h-12 bg-foreground/5 rounded-xl flex items-center justify-center">
                            <feat.icon className="w-6 h-6 text-foreground" />
                        </div>
                        <h3 className="text-xl font-bold">{feat.title}</h3>
                        <p className="text-muted text-sm leading-relaxed">{feat.desc}</p>
                    </div>
                ))}
            </div>

            <section className="glass-card p-12 rounded-3xl text-center space-y-6">
                <h2 className="text-3xl font-bold">Trusted by Thousands</h2>
                <p className="text-white/60 max-w-xl mx-auto">
                    Since 2024, GFC Neural has processed over $40M in verification requests, ensuring that buyers and sellers interact with complete confidence.
                </p>
                <div className="flex justify-center gap-8 opacity-20 filter grayscale">
                    {/* Mock Brand Slugs */}
                    <span className="font-black text-xl italic uppercase tracking-tighter">FINTECH</span>
                    <span className="font-black text-xl italic uppercase tracking-tighter">SECURE_APP</span>
                    <span className="font-black text-xl italic uppercase tracking-tighter">BLOCK_CHAIN</span>
                </div>
            </section>
        </main>
    );
}
