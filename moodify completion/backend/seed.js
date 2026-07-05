const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
const id3 = require("node-id3");
require("dotenv").config();

const songSchema = new mongoose.Schema({
    url: String,
    posterUrl: String,
    title: String,
    mood: String
});
const songModel = mongoose.model("songs", songSchema);

const MOODS = ["sad", "happy", "surprised", "neutral"];

async function seed() {
    console.log("Connecting to database...");
    await mongoose.connect(process.env.MONGO_URI);
    
    // Clear existing songs (optional)
    await songModel.deleteMany({});
    console.log("Cleared existing songs.");

    const songsDir = path.join(__dirname, "../songs");
    if (!fs.existsSync(songsDir)) {
        console.error("Songs directory not found at " + songsDir);
        process.exit(1);
    }

    const files = fs.readdirSync(songsDir).filter(f => f.endsWith(".mp3"));
    console.log(`Found ${files.length} songs in local folder.`);

    const songDocuments = [];

    for (const file of files) {
        const filePath = path.join(songsDir, file);
        const buffer = fs.readFileSync(filePath);
        
        let title = file.replace(".mp3", "");
        let posterUrl = "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500"; // default fallback poster
        
        try {
            const tags = id3.read(buffer);
            if (tags.title) title = tags.title;
        } catch (e) {
            // ignore tag read errors
        }

        // Randomly assign a mood for testing
        const mood = MOODS[Math.floor(Math.random() * MOODS.length)];

        songDocuments.push({
            title: title,
            url: `http://localhost:3000/static/songs/${encodeURIComponent(file)}`,
            posterUrl: posterUrl,
            mood: mood
        });
    }

    await songModel.insertMany(songDocuments);
    console.log(`Successfully seeded ${songDocuments.length} songs!`);
    await mongoose.disconnect();
}

seed().catch(console.error);
