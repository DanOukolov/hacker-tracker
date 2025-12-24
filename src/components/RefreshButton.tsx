'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function RefreshButton() {
    const [loading, setLoading] = useState(false);
    const [autoScan, setAutoScan] = useState(false);
    const router = useRouter();

    const handleRefresh = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/refresh', { method: 'POST' });
            if (res.ok) {
                router.refresh();
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (autoScan) {
            handleRefresh(); // Immediate scan on enable
            interval = setInterval(handleRefresh, 60000); // Scan every 1 minute
        }
        return () => clearInterval(interval);
    }, [autoScan]);

    return (
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
                <label className="text-xs uppercase font-mono text-green-500 cursor-pointer select-none">
                    <input
                        type="checkbox"
                        checked={autoScan}
                        onChange={(e) => setAutoScan(e.target.checked)}
                        className="mr-2 accent-green-500"
                    />
                    Auto-Scan
                </label>
                {autoScan && <span className="animate-pulse w-2 h-2 bg-green-500 rounded-full"></span>}
            </div>
            <button
                onClick={handleRefresh}
                disabled={loading}
                className={`px-4 py-2 border border-green-500 text-green-500 hover:bg-green-500 hover:text-black transition-colors font-mono uppercase text-sm ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
                {loading ? 'Scanning...' : 'Scan Now'}
            </button>
        </div>
    );
}
