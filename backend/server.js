const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ Routes
const authRoutes = require('./routes/authRoutes');
const phaseRoutes = require('./routes/phaseRoutes');
const submissionRoutes = require('./routes/submissionRoutes');
const teamRoutes = require('./routes/teamRoutes');
const meetingRoutes = require('./routes/meetingRoutes');
const profileRoutes = require('./routes/profileRoutes');
const subjectRoutes = require('./routes/subjectRoutes');

// ✅ API Routes
app.use('/api/auth', authRoutes);
app.use('/api/phase', phaseRoutes);
app.use('/api/submissions', submissionRoutes);
app.use('/api/teams', teamRoutes);
app.use('/api/meetings', meetingRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/subjects', subjectRoutes);

// ✅ Test Route (VERY IMPORTANT for debugging)
app.get('/', (req, res) => {
  res.send('API is running...');
});

// ✅ Error Handler (helps debugging)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: err.message || 'Something went wrong'
  });
});

// ✅ MongoDB Connection
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/pbl')
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err);
  });