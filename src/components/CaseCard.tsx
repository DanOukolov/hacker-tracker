'use client';

import { useState } from 'react';

interface Filing {
    id: number;
    title: string;
    link: string;
    published_date: string;
    ai_summary: string | null;
    keywords_found: string;
    is_hacker_related: boolean;
}

export default function CaseCard({ filing }: { filing: Filing }) {
    const [expanded, setExpanded] = useState(false);

    return (
        <div className="glass p-4 rounded-lg mb-4 border-l-4 border-green-500">
            <div className="flex justify-between items-start">
                <h3 className="text-xl font-bold text-green-400 mb-2 font-mono">{filing.title}</h3>
                <span className="text-xs text-gray-400 font-mono">{new Date(filing.published_date).toLocaleDateString()}</span>
            </div>

            <div className="mb-2">
                <span className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded font-mono">
                    MATCH: {filing.keywords_found || 'Unknown'}
                </span>
            </div>

            {filing.ai_summary && (
                <div className="mt-4 p-3 bg-black/50 rounded text-gray-300 text-sm font-sans leading-relaxed border border-gray-700">
                    <strong className="text-green-500 block mb-1 font-mono">AI SUMMARY:</strong>
                    {filing.ai_summary}
                </div>
            )}

            <div className="mt-4 flex justify-between items-center">
                <a
                    href={filing.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-500 hover:underline text-sm font-mono"
                >
                    [VIEW SOURCE]
                </a>
            </div>
        </div>
    );
}
