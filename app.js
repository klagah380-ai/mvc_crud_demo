const express = require('express');
const app = express();

// Use Render's port or fallback for local
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import routes
const userRoutes = require('./routes/userRoutes');
app.use('/users', userRoutes);

// Test route
app.get('/', (req, res) => {
  res.send('Server is running');
});

// Correct listen
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
