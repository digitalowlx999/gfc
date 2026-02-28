export default function PrivacyPage() {
    return (
        <main className="min-h-screen py-20 px-6 max-w-3xl mx-auto space-y-12">
            <h1 className="text-4xl font-bold">Privacy <span className="premium-gradient-text">Protocol</span></h1>

            <div className="space-y-8 text-muted text-sm leading-relaxed">
                <div className="space-y-4">
                    <h2 className="text-foreground text-lg font-bold">Privacy First Methodology</h2>
                    <p>GFC Universal was built on the principle of Zero-Knowledge Proofs. We believe that what you verify is your business alone.</p>
                </div>

                <div className="space-y-4">
                    <h2 className="text-foreground text-lg font-bold">Data Collection</h2>
                    <p>We specifically do NOT collect: IP addresses, Browser fingerprints, Location data, or Behavioral analytics. Our only input is what you provide in the verification form.</p>
                </div>

                <div className="space-y-4">
                    <h2 className="text-foreground text-lg font-bold">Encryption Standard</h2>
                    <p>All data in transit is encrypted using TLS 1.3 and ChaCha20-Poly1305. This ensures that even in the unlikely event of a packet intercept, your data remains unreadable.</p>
                </div>

                <div className="space-y-4">
                    <h2 className="text-foreground text-lg font-bold">Third Party Disclosures</h2>
                    <p>We never sell, rent, or lease our ephemeral verification logs to third parties. We are funded by high-volume verification partnerships, not by your data.</p>
                </div>
            </div>
        </main>
    );
}
