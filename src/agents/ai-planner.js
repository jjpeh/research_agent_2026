import apiClient from '../utils/api-client.js';

/**
 * Generates a search query based on user intent using an AI model.
 * @param {string} intent - The user's research goal.
 * @returns {Promise<string>} The generated search query.
 */
export async function planSearchQuery(intent) {
  console.log(`Planning search query for intent: "${intent}"`);

  // In a real implementation, this would call an AI API.
  // For now, we'll use a simple placeholder.
  const searchQuery = `companies related to ${intent}`;

  console.log(`Generated search query: "${searchQuery}"`);
  return searchQuery;
}
