const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  action: String,
  details: Object,
  changedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

const issueSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },

    description: String,

    key: String, // LP-1

    type: {
      type: String,
      enum: ['Task', 'Bug', 'Story'],
      default: 'Task'
    },

    status: {
      type: String,
      enum: ['TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE'],
      default: 'TODO'
    },

    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Critical'],
      default: 'Medium'
    },

    severity: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Critical']
    },

    assignee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },

    reporter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },

    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: true
    },

    dueDate: Date,

    estimatedHours: Number,
    actualHours: Number,

    labels: [String],

    watchers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      }
    ],

    comments: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Comment'
      }
    ],

    attachments: [
      {
        fileName: String,
        url: String,
        uploadedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User'
        },
        uploadedAt: {
          type: Date,
          default: Date.now
        }
      }
    ],

    activityLog: [activitySchema]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Issue', issueSchema);