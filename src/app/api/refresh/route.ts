import { NextResponse } from 'next/server';
import { fetchAndProcessFeed } from '@/lib/rss';
import { initDb } from '@/lib/db';

export async function POST() {
    try {
        initDb(); // Ensure DB is ready
        await fetchAndProcessFeed();
        return NextResponse.json({ success: true, message: 'Feed processed successfully' });
    } catch (error) {
        console.error('Refresh error:', error);
        return NextResponse.json({ success: false, error: 'Failed to process feed' }, { status: 500 });
    }
}
