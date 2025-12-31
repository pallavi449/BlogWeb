const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    originalContent: { type: String }, // Store the older version here
    url: {
        type: String,
        required: true,
        unique: true
    },
    publishedDate: {
        type: Date,
        default: Date.now
    },
    scrapedAt: {
        type: Date,
        default: Date.now
    },
    references: [{
        type: String
    }]
});

module.exports = mongoose.model('Article', articleSchema);
