import db, { initDb } from '@/lib/db';
import CaseCard from '@/components/CaseCard';
import RefreshButton from '@/components/RefreshButton';

export const dynamic = 'force-dynamic'; // Force re-render on request

export default function Home() {
    // Ensure DB is ready (optional here if guaranteed by other means, but safe to check)
    // Actually initDb checks IF NOT EXISTS so it is cheap.
    // But running it on every render might be slightly weird, though safe.
    // Let's rely on the API route or just run it once. 
    // For safety in dev, I'll call it here too or just assume it works.
    try {
        initDb();
    } catch (e) {
        console.error("DB Init failed", e);
    }

    let filings: any[] = [];
    try {
        filings = db.prepare('SELECT * FROM filings WHERE is_hacker_related = 1 ORDER BY published_date DESC').all();
    } catch (e) {
        console.error("Query failed", e);
        // Likely table doesn't exist yet if initDb failed or hasn't run.
    }

    return (
        <main className="min-h-screen bg-black text-green-500 p-8 font-mono relative overflow-hidden">
            {/* Background Matrix/Grid effect placeholder - using CSS in globals */}
            <div className="max-w-4xl mx-auto z-10 relative">
                <header className="mb-10 border-b border-green-800 pb-4 flex justify-between items-center">
                    <div>
                        <h1 className="text-4xl font-bold neon-text mb-2">HACKER TRACKER_</h1>
                        <p className="text-sm opacity-70">MONITORING: COURT_LISTENER // TARGET: CYBER_CRIME</p>
                    </div>
                    <RefreshButton />
                </header>

                <section>
                    <div className="flex justify-between items-end mb-4">
                        <h2 className="text-lg uppercase border-b border-green-500 inline-block pb-1">Recent Intercepts</h2>
                        <span className="text-xs">{filings.length} RECORDS FOUND</span>
                    </div>

                    {filings.length === 0 ? (
                        <div className="text-center py-20 border border-green-900 border-dashed rounded opacity-50">
                            <p>NO DATA INTERCEPTED.</p>
                            <p className="text-xs mt-2">INITIATE SCAN TO BEGIN.</p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {filings.map((filing) => (
                                <CaseCard key={filing.id} filing={filing} />
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}
