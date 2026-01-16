import apiClient from '../utils/api-client.js';

/**
 * Searches the web for a given query.
 * @param {string} query - The search query.
 * @returns {Promise<string[]>} A list of URLs found.
 */
export async function searchWeb(query) {
  console.log(`Searching the web for: "${query}"`);

  // In a real implementation, this would call a search API.
  // For now, we'll return a list of placeholder URLs.
  const results = [
    'https://appworks.tw/', 'https://en.wikipedia.org/wiki/Airbnb'
  ];

  console.log(`Found ${results.length} results.`);
  return results;
}
