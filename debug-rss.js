const Parser = require('rss-parser');
const parser = new Parser();

const FEED_URL = 'https://www.courtlistener.com/feed/search/';

async function debugFeed() {
    try {
        console.log(`Fetching from ${FEED_URL}...`);
        const feed = await parser.parseURL(FEED_URL);
        console.log(`Fetched ${feed.items.length} items.`);

        if (feed.items.length > 0) {
            const item = feed.items[0]; // Just check the first one
            console.log('Available keys:', Object.keys(item));
            console.log('Full Item:', JSON.stringify(item, null, 2));
        }
    } catch (error) {
        console.error('Error fetching feed:', error);
    }
}

debugFeed();
