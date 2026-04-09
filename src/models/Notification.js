const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    type: {
      type: String,
      enum: [
        'ISSUE_CREATED',
        'ISSUE_ASSIGNED',
        'COMMENT_ADDED',
        'STATUS_CHANGED'
      ],
      required: true
    },

    message: {
      type: String,
      required: true
    },

    issue: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Issue'
    },

    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project'
    },

    isRead: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Notification', notificationSchema);