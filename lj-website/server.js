const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();

const PORT = process.env.PORT || 3000;

// Serve frontend
app.use(express.static("public"));

// API: auto-detect folder sets and images
app.get("/api/gallery", (req, res) => {
    const setsDir = path.join(__dirname, "public", "sets");

    let result = [];

    const sets = fs.readdirSync(setsDir).filter(folder =>
        fs.statSync(path.join(setsDir, folder)).isDirectory()
    );

    sets.forEach(setName => {
        const imagesPath = path.join(setsDir, setName);
        const images = fs.readdirSync(imagesPath)
            .filter(file => file.match(/\.(jpg|jpeg|png|webp)$/i))
            .map(img => `/sets/${setName}/${img}`);

        result.push({
            set: setName,
            images: images
        });
    });

    res.json(result);
});

app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
