const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Generate OTP
const generateOTP = () =>
  Math.floor(100000 + Math.random() * 900000).toString();


// 1. Send Verification Code
exports.sendVerification = async (email) => {
  if (!email) throw new Error("Email is required");

  const code = generateOTP();

  let user = await User.findOne({ email });

  if (!user) {
    user = await User.create({ email });
  }

  user.verificationCode = code;
  user.verificationCodeExpires = Date.now() + 10 * 60 * 1000; // 10 min

  await user.save();

  // TODO: integrate email service (nodemailer)
  console.log("OTP:", code);

  return { email };
};


// 2. Verify OTP
exports.verifyOtp = async (email, code) => {
  const user = await User.findOne({ email });

  if (!user) throw new Error("User not found");

  if (
    user.verificationCode !== code ||
    user.verificationCodeExpires < Date.now()
  ) {
    throw new Error("Invalid verification code");
  }

  user.isEmailVerified = true;
  user.verificationCode = null;
  user.verificationCodeExpires = null;

  await user.save();

  return user;
};


// 3. Complete Account Setup
exports.completeAccountSetup = async (email, fullName, password) => {
  const user = await User.findOne({ email });

  if (!user) throw new Error("User not found");

  const hashed = await bcrypt.hash(password, 10);

  user.fullName = fullName;
  user.password = hashed;

  await user.save();

  return user;
};

exports.getCurrentUser = async (userId) => {
  const user = await User.findById(userId).select('-password');

  if (!user) throw new Error("User not found");

  return user;
};

// 4. Login
exports.login = async (email, password) => {
  const user = await User.findOne({ email });

  if (!user) throw new Error("User not found");

  if (!user.password) {
    throw new Error("Complete account setup first");
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) throw new Error("Invalid password");

  const token = jwt.sign(
    { userId: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  return { user, token };
};

exports.completeStoreInfo = async (userId, siteName) => {
  if (!siteName) throw new Error("Site name is required");

  const user = await User.findById(userId);
  if (!user) throw new Error("User not found");

  user.siteName = siteName;

  await user.save();

  return {};
};


exports.completeWorkType = async (userId, workType) => {
  if (!workType) throw new Error("Work type is required");

  const user = await User.findById(userId);
  if (!user) throw new Error("User not found");

  user.workType = workType;

  await user.save();

  return {};
};


exports.selectTemplate = async (userId, template) => {
  if (!template) throw new Error("Template is required");

  const user = await User.findById(userId);
  if (!user) throw new Error("User not found");

  user.selectedTemplate = template;

  user.accountSetupComplete = true;

  await user.save();

  return { template };
};