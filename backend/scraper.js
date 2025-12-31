const axios = require('axios');
const cheerio = require('cheerio');
const mongoose = require('mongoose');
const Article = require('./models/Article');

const MONGODB_URI = 'mongodb://127.0.0.1:27017/beyondchats-blog';

const targetUrls = [
    'https://beyondchats.com/blogs/introduction-to-chatbots/',
    'https://beyondchats.com/blogs/live-chatbot/',
    'https://beyondchats.com/blogs/virtual-assistant/',
    'https://beyondchats.com/blogs/lead-generation-chatbots/',
    'https://beyondchats.com/blogs/chatbots-for-small-business-growth/'
];

const TurndownService = require('turndown');
const turndownService = new TurndownService();

// Configure Turndown to keep specific elements if needed or ignore others
turndownService.remove(['script', 'style', 'iframe']);

async function scrapeArticle(url) {
    try {
        const { data } = await axios.get(url);
        const $ = cheerio.load(data);

        // Selectors might need adjustment based on actual page structure
        const title = $('h1').first().text().trim() || $('h2.entry-title').text().trim();

        // Attempt to find the main content. 
        let contentHtml = $('.entry-content').html();
        if (!contentHtml) {
            contentHtml = $('.elementor-widget-theme-post-content').html();
        }
        if (!contentHtml) {
            contentHtml = $('article').html(); // Fallback
        }

        if (!contentHtml) return null;

        // Convert HTML to Markdown
        const content = turndownService.turndown(contentHtml);

        // Try to extract a date
        let dateStr = $('.published').text().trim() || $('meta[property="article:published_time"]').attr('content');

        return {
            title,
            content,
            url,
            publishedDate: dateStr ? new Date(dateStr) : undefined
        };
    } catch (error) {
        console.error(`Error scraping ${url}:`, error.message);
        return null;
    }
}

async function run() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        for (const url of targetUrls) {
            console.log(`Scraping: ${url}`);
            const articleData = await scrapeArticle(url);

            if (articleData) {
                const existing = await Article.findOne({ url: articleData.url });
                if (!existing) {
                    await Article.create(articleData);
                    console.log(`Saved: ${articleData.title}`);
                } else {
                    
                    existing.content = articleData.content;
                    // We also update originalContent if it's empty, so we have a structured backup.
                    if (!existing.originalContent) {
                        existing.originalContent = articleData.content;
                    }
                    await existing.save();
                    console.log(`Updated (Structured): ${articleData.title}`);
                }
            }
        }

        console.log('Scraping completed.');
        process.exit(0);
    } catch (error) {
        console.error('Script failed:', error);
        process.exit(1);
    }
}

run();
