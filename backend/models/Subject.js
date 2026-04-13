const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Subject name is required'],
      trim: true
    },

    semester: {
      type: Number,
      required: [true, 'Semester is required'],
      min: 1,
      max: 8
    },

    code: {
      type: String,
      required: [true, 'Subject code is required'],
      uppercase: true,
      unique: true,
      trim: true
    },

    branch: {
      type: String,
      default: 'CSE',
      trim: true
    },

    coordinator: {
      type: String,
      trim: true,
      default: 'N/A'
    },

    description: {
      type: String,
      trim: true,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

// ✅ Prevent duplicate model error (important in dev)
module.exports =
  mongoose.models.Subject || mongoose.model('Subject', subjectSchema);