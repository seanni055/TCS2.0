const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = 3000;

// Middleware to log requests for debugging
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Serve static files from the 'models' directory
app.use('/models', express.static(path.join(__dirname, 'public', 'models')));

// Debug endpoint to list files in the models directory
app.get('/debug/files', (req, res) => {
    const modelsDir = path.join(__dirname, 'public', 'models');
    fs.readdir(modelsDir, (err, files) => {
        if (err) {
            console.error("Could not list directory.", err);
            return res.status(500).send('Error listing model files.');
        }
        res.json(files);
    });
});

// Set custom headers for GLTF and BIN files
app.use((req, res, next) => {
    if (req.url.endsWith('.gltf')) {
        res.setHeader('Content-Type', 'model/gltf+json');
    } else if (req.url.endsWith('.bin')) {
        res.setHeader('Content-Type', 'application/octet-stream');
    } else if (req.url.endsWith('.glb')) {
        res.setHeader('Content-Type', 'model/gltf-binary');
    }
    next();
});

// Catch-all for 404 Not Found responses
app.use((req, res) => {
    res.status(404).send('File not found.');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
