const mongoose = require('mongoose');
const Subject = require('./models/Subject');

// ✅ Connect DB
mongoose.connect('mongodb://127.0.0.1:27017/pbl')
  .then(() => console.log('✅ MongoDB connected for seeding'))
  .catch(err => console.error('❌ DB connection error:', err));

const subjects = [
  { name: 'Web Development', semester: 4, code: 'WD101' },
  { name: 'Machine Learning', semester: 4, code: 'ML102' },
  { name: 'Data Science', semester: 4, code: 'DS103' },
  { name: 'Java Programming', semester: 4, code: 'JP104' }
];

const seedData = async () => {
  try {
    await Subject.deleteMany(); // clear old data
    await Subject.insertMany(subjects);

    console.log('✅ Subjects inserted successfully');

    mongoose.connection.close(); // ✅ close connection properly
  } catch (error) {
    console.error('❌ Seeding error:', error);
    mongoose.connection.close();
  }
};

seedData();