const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },

    password: {
      type: String
    },

    isEmailVerified: {
      type: Boolean,
      default: false
    },

    verificationCode: String,
    verificationCodeExpires: Date,

    // Onboarding fields
    siteName: String,
    workType: String,
    selectedTemplate: String,

    accountSetupComplete: {
      type: Boolean,
      default: false
    },

    // ✅ Phase 2 additions
    teamMemberships: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Team'
      }
    ],

    createdTeams: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Team'
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);