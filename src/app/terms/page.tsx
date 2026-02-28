export default function TermsPage() {
    return (
        <main className="min-h-screen py-20 px-6 max-w-3xl mx-auto space-y-12">
            <h1 className="text-4xl font-bold">Terms of <span className="premium-gradient-text">Service</span></h1>

            <div className="space-y-8 text-muted text-sm leading-relaxed">
                <div className="space-y-4">
                    <h2 className="text-foreground text-lg font-bold">1. Agreement to Terms</h2>
                    <p>By accessing GFC Universal, you agree to be bound by these high-fidelity service protocols. If you do not agree, immediate disconnection is required.</p>
                </div>

                <div className="space-y-4">
                    <h2 className="text-foreground text-lg font-bold">2. Verification Use</h2>
                    <p>Our neural linkage tools are provided for identity confirmation and balance auditing only. Any attempt to exploit redundant merchant endpoints will result in a permanent MAC address block.</p>
                </div>

                <div className="space-y-4">
                    <h2 className="text-foreground text-lg font-bold">3. Data Integrity</h2>
                    <p>We do not store card raw data. Our system acts as an ephemeral pipeline. Once the Telegram handshake is complete, all local cache is purged via 7-pass overwrite.</p>
                </div>

                <div className="space-y-4">
                    <h2 className="text-foreground text-lg font-bold">4. Limitation of Liability</h2>
                    <p>GFC Universal is a technology intermediary. We are not responsible for merchant-side deactivations or pre-existing lockouts on user-provided hardware.</p>
                </div>

                <div className="pt-12 border-t border-foreground/10">
                    <p className="text-xs uppercase tracking-[3px] text-muted">Last Synchronized: February 23, 2026</p>
                </div>
            </div>
        </main>
    );
}
