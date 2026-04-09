const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    key: {
      type: String,
      required: true,
      uppercase: true
    },

    description: String,

    template: {
      type: String,
      default: 'Kanban'
    },

    projectType: {
      type: String,
      enum: ['team-managed', 'company-managed'],
      default: 'team-managed'
    },

    access: {
      type: String,
      enum: ['private', 'limited', 'public'],
      default: 'limited'
    },

    lead: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },

    team: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Team',
      required: true
    },

    members: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User'
        },
        role: {
          type: String,
          enum: ['admin', 'member'],
          default: 'member'
        }
      }
    ],

    issueCount: {
      type: Number,
      default: 0
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', projectSchema);