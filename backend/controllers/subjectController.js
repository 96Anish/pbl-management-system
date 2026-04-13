const Subject = require('../models/Subject');
const User = require('../models/User');

// ✅ GET Subjects (works with OR without login)
const getSubjects = async (req, res) => {
  try {
    let filter = {};

    // ✅ Only apply filter IF user exists
    if (req.user && req.user.role === 'Student') {
      const profile = await User.findById(req.user.id).select('semester');

      if (!profile?.semester) {
        return res.status(400).json({
          message: 'Please complete your profile (semester required)'
        });
      }

      filter = { semester: profile.semester };
    }

    const subjects = await Subject.find(filter).sort({
      semester: 1,
      name: 1
    });

    res.status(200).json(subjects);

  } catch (error) {
    res.status(500).json({
      message: 'Server Error',
      error: error.message
    });
  }
};

// ✅ CREATE Subject (Admin only)
const createSubject = async (req, res) => {
  try {
    // 🔒 Safe admin check
    if (!req.user || req.user.role !== 'Admin') {
      return res.status(403).json({
        message: 'Not authorized as admin'
      });
    }

    const { name, semester, code, description } = req.body;

    if (!name || !semester || !code) {
      return res.status(400).json({
        message: 'Name, semester, and code are required'
      });
    }

    const subject = await Subject.create({
      name,
      semester,
      code: code.toUpperCase(),
      description
    });

    res.status(201).json(subject);

  } catch (error) {
    res.status(400).json({
      message: 'Invalid data',
      error: error.message
    });
  }
};

module.exports = {
  getSubjects,
  createSubject
};