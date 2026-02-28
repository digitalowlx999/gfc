import Link from "next/link";
import { Shield, Globe, Lock as LockIcon, Twitter, Github, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="w-full mt-20 pb-12 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 pt-12 border-t border-foreground/10">
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-foreground text-background rounded flex items-center justify-center font-bold text-sm">G</div>
                        <span className="font-bold text-lg">GFC Checker</span>
                    </div>
                    <p className="text-sm text-muted leading-relaxed">
                        The world's most advanced gift card verification neural linkage. Secure, fast, and encrypted.
                    </p>
                    <div className="flex gap-4">
                        <Twitter className="w-5 h-5 text-muted hover:text-foreground transition-colors cursor-pointer" />
                        <Github className="w-5 h-5 text-muted hover:text-foreground transition-colors cursor-pointer" />
                        <Mail className="w-5 h-5 text-muted hover:text-foreground transition-colors cursor-pointer" />
                    </div>
                </div>

                <div>
                    <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-semi">Services</h4>
                    <ul className="space-y-4 text-sm text-muted">
                        <li><Link href="/" className="hover:text-foreground transition-colors">Card Verification</Link></li>
                        <li><Link href="/about" className="hover:text-foreground transition-colors">Neural Engine</Link></li>
                        <li><Link href="/faq" className="hover:text-foreground transition-colors">Success Rates</Link></li>
                        <li><Link href="https://t.me/GFC_Support_Official" className="hover:text-foreground transition-colors">Direct Support</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-semi">Legal</h4>
                    <ul className="space-y-4 text-sm text-muted">
                        <li><Link href="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link></li>
                        <li><Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
                        <li><Link href="/terms" className="hover:text-foreground transition-colors">Cookie Policy</Link></li>
                        <li><Link href="/about" className="hover:text-foreground transition-colors">Compliance</Link></li>
                    </ul>
                </div>

                <div className="glass-card p-6 rounded-2xl border-foreground/5">
                    <h4 className="font-bold mb-4 text-sm flex items-center gap-2">
                        <Shield className="w-4 h-4 text-green-500" /> System Status
                    </h4>
                    <div className="flex items-center justify-between text-xs mb-2">
                        <span className="text-muted">Network Load</span>
                        <span className="text-green-500">Normal (12ms)</span>
                    </div>
                    <div className="w-full bg-foreground/5 h-1 rounded-full overflow-hidden">
                        <div className="bg-green-500 w-[84%] h-full" />
                    </div>
                    <div className="mt-6 flex items-center justify-between">
                        <span className="text-[10px] text-muted uppercase tracking-widest font-bold">Trust Score</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 bg-blue-500/10 text-blue-500 rounded-full border border-blue-500/20">A+ RATED</span>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-12 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] text-muted uppercase tracking-[2px]">
                <span>&copy; 2026 GFC Neural. Ver: 4.2.0-STABLE</span>
                <div className="flex items-center gap-6">
                    <span className="flex items-center gap-1"><Globe className="w-3 h-3" /> Worldwide Nodes</span>
                    <span className="flex items-center gap-1"><LockIcon className="w-3 h-3" /> 256-bit SSL</span>
                </div>
            </div>
        </footer>
    );
}
