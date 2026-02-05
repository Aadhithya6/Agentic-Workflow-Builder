const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // In production, you might want to restrict this to your frontend URL
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('MongoDB Connection Error:', err));

// Routes (Placeholder)
app.get('/', (req, res) => {
  res.send('Agentic Workflow Builder API');
});

// Import Routes
const workflowRoutes = require('./routes/workflows');
const runRoutes = require('./routes/runs');

app.use('/workflows', workflowRoutes);
app.use('/runs', runRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
