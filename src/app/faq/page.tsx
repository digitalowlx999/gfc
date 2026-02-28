import { Search, HelpCircle } from "lucide-react";

export default function FAQPage() {
    const faqs = [
        { q: "Is this checker real-time?", a: "Yes. Our neural linkage connects directly to merchant gateways to fetch the most accurate snapshot of your card status." },
        { q: "How long does verification take?", a: "Standard verification takes 2-5 seconds. High-traffic nodes may take up to 10 seconds." },
        { q: "Do you store my gift card code?", a: "Absolutely not. Your data is encrypted at the edge and sent directly to the verifier's secure terminal. No data lives on our servers." },
        { q: "The checker says my card is invalid?", a: "Please ensure you have entered the code exactly as printed. Check for digits like '0' vs 'O' or '1' vs 'I'." },
    ];

    return (
        <main className="min-h-screen py-20 px-6 max-w-3xl mx-auto space-y-12">
            <div className="text-center space-y-4">
                <h1 className="text-4xl font-bold tracking-tight">Help <span className="premium-gradient-text">Center</span></h1>
                <div className="relative max-w-md mx-auto">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                    <input
                        type="text"
                        placeholder="Search for answers..."
                        className="w-full pl-12 pr-4 py-4 rounded-2xl glass-input text-sm"
                    />
                </div>
            </div>

            <div className="space-y-4">
                {faqs.map((faq, i) => (
                    <div key={i} className="glass-card p-6 rounded-2xl space-y-2 border-foreground/5">
                        <h3 className="font-bold flex items-center gap-2">
                            <HelpCircle className="w-4 h-4 text-blue-500" /> {faq.q}
                        </h3>
                        <p className="text-sm text-muted ml-6">{faq.a}</p>
                    </div>
                ))}
            </div>

            <div className="glass-card p-8 rounded-3xl text-center border-blue-500/20 bg-blue-500/5">
                <h3 className="font-bold text-lg mb-2 text-foreground">Still need help?</h3>
                <p className="text-sm text-muted mb-6">Our senior engineers are available 24/7 via the encrypted Telegram support channel.</p>
                <button className="bg-foreground text-background font-bold px-8 py-3 rounded-xl hover:opacity-90 transition-opacity">
                    Contact Support
                </button>
            </div>
        </main>
    );
}
