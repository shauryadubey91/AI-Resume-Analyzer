require('dotenv').config();

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 4000;

const connectDB = require('./conn');
connectDB();

app.use(express.json());

app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true
}));

// Routes
const ResumeRoutes = require('./routes/resume');
const UserRoutes = require('./routes/user');

app.use('/api/user', UserRoutes);
app.use('/api/resume', ResumeRoutes);

app.get('/', (req, res) => {
    res.send("API running 🚀");
});

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});