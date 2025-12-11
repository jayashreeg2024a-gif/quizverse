console.log("Step 1: Basic Node.js works");
try {
    require('dotenv').config();
    console.log("Step 2: dotenv works");
} catch (e) { console.error("Step 2 failed:", e.message); }

try {
    const app = require('./app');
    console.log("Step 3: app.js loaded");
} catch (e) { console.error("Step 3 failed:", e.message); }
