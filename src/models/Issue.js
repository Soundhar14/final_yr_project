const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema(
  {
    key: String,

    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: true
    },

    title: {
      type: String,
      required: true
    },

    description: String,

    type: {
      type: String,
      enum: ['Bug', 'Task', 'Feature'],
      required: true
    },

    status: {
      type: String,
      enum: ['TODO', 'IN_PROGRESS', 'DONE'],
      default: 'TODO'
    },

    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Critical'],
      default: 'Medium'
    },

    reporter: String,
    assignee: String,

    severity: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Critical']
    },

    aiMetadata: {
      isBugDetected: Boolean,
      confidence: Number,
      analyzedAt: Date
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Issue', issueSchema);