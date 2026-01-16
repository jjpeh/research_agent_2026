import { searchWeb } from './src/tools/web-searcher.js';
import { scrapeWebsite } from './src/tools/web-scraper.js';
import { draftEmail } from './src/agents/email-drafter.js';
import { planSearchQueriesFromVibe } from './src/agents/agent_logic.js';

async function main() {
  console.log('Research and Outreach Agent is running!');

  const vibe = 'Find eco-friendly startups in Kaohsiung';
  const searchQueries = await planSearchQueriesFromVibe(vibe);
  const alreadyScrapedUrls = new Set();

  for (const query of searchQueries) {
    const searchResults = await searchWeb(query);

    for (const url of searchResults) {
      if (alreadyScrapedUrls.has(url)) {
        console.log(`Skipping already scraped URL: ${url}`);
        continue;
      }

      const scrapedContent = await scrapeWebsite(url);
      if (scrapedContent) {
        alreadyScrapedUrls.add(url);
        const email = await draftEmail(scrapedContent);
        console.log(`\n--- Drafted Email for ${url} (from query: "${query}") ---\n${email}\n------------------------------------\n`);
      }
    }
  }
}

main();
