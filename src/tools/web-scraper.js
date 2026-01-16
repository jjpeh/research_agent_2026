import axios from 'axios';
import * as cheerio from 'cheerio';

/**
 * Scrapes the text content from a given URL.
 * @param {string} url - The URL to scrape.
 * @returns {Promise<string>} The scraped text content.
 */
export async function scrapeWebsite(url) {
  console.log(`Scraping website: ${url}`);

  try {
    const { data } = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
    });
    const $ = cheerio.load(data);
    const textContent = $('body').text();
    
    console.log(`Successfully scraped ${url}`);
    return textContent.trim();
  } catch (error) {
    console.error(`Error scraping ${url}:`, error);
    return '';
  }
}
