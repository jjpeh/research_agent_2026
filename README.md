# Research and Outreach Agent

This project is a Node.js application that automates the process of researching companies and drafting personalized outreach emails.

## Project Plan

### 1. Core Components

- **AI Planner:** Takes a user's intent (e.g., "find tech startups in SF that recently received funding") and generates a targeted search query.
- **Web Searcher:** Uses a search API (like Brave Search or Serper) to execute the search query and find relevant companies.
- **Web Scraper:** Scrapes the text content from the websites of the found companies.
- **Email Drafter:** Uses an AI model to analyze the scraped text and draft a personalized outreach email.

### 2. Project Structure

```
research-and-outreach-agent/
├── src/
│   ├── agents/
│   │   ├── ai-planner.js
│   │   ├── email-drafter.js
│   ├── tools/
│   │   ├── web-searcher.js
│   │   ├── web-scraper.js
│   ├── utils/
│   │   └── api-client.js
│   └── index.js
├── .env
├── package.json
└── README.md
```

### 3. Setup and Installation

1. Clone the repository.
2. Install dependencies with `npm install`.
3. Create a `.env` file and add your API keys for the AI model and search tool.
4. Run the application with `node src/index.js`.
