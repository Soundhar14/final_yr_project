const mongoose = require('mongoose');

const sprintSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: true
    },

    name: {
      type: String,
      required: true
    },

    startDate: Date,
    endDate: Date,

    status: {
      type: String,
      enum: ['Active', 'Completed'],
      default: 'Active'
    },

    issues: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Issue'
      }
    ],

    // 🔥 AI Planning
    aiPlanningData: {
      recommendations: [String],
      estimatedCapacity: Number,
      plannedAt: Date
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Sprint', sprintSchema);