const express = require('express');
const router = express.Router();

const {
  getSubjects,
  createSubject
} = require('../controllers/subjectController');

const { protect } = require('../middlewares/authMiddleware');

// ✅ OPTIONAL: Role-based access (Admin only)
const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'Admin') {
    next();
  } else {
    return res.status(403).json({ message: 'Access denied. Admin only.' });
  }
};

// ✅ GET subjects (used in dropdown)
// ⚠️ Removed protect so dropdown works without token issues
router.get('/', getSubjects);

// ✅ CREATE subject (Admin only)
router.post('/', protect, isAdmin, createSubject);

module.exports = router;