import express from 'express';
import cors from 'cors';

const app = express();

// Basic Configurations
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));
app.use(express.static('public'));

// Cors Configuration
app.use(cors({
    origin: process.env.CORS_ORIGIN?.split(',') || "http://localhost:5173",
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));


app.get('/', (req, res) => {
    res.send('Hello World!')
});

export default app;



// ----------------------------------------------------------------------------------------------------------

// 💻 Development:

// Browser opens localhost:3000 (React app)
// React app calls localhost:8000 (Express API)
// CORS says "localhost:3000 is allowed" ✅
// They talk to each other ✅

// ─────────────────────────────────────────

// 🚀 Production:

// User opens https://myapp.com (React app, deployed)
// React app calls https://api.myapp.com (Express API, deployed)
// CORS says "myapp.com is allowed" ✅
// They talk to each other ✅
