import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Generates a personalized email using the Google Gemini API.
 * @param {string} scrapedContent - The first 2000 characters of scraped text.
 * @returns {Promise<string>} A personalized, 3-sentence email.
 */
async function generatePersonalizedEmail(scrapedContent) {
  console.log('Generating personalized email with Gemini API...');

  try {
                        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    const prompt = `You are a professional outreach assistant. Based on this website text, identify one specific unique initiative or project they are working on and write a 3-sentence outreach email. Do not use placeholders like [mention something].\n\nWebsite text: "${scrapedContent}"`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const email = response.text();

    return email;
  } catch (error) {
    console.error('Error generating email with Gemini:', error);
    return 'Failed to generate personalized email.';
  }
}

export async function draftEmail(content) {
  console.log('Drafting email based on scraped content...');

  const truncatedContent = content.substring(0, 2000);
  const email = await generatePersonalizedEmail(truncatedContent);

  console.log('Email drafted successfully.');
  return email;
}
