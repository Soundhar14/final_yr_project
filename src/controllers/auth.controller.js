const authService = require('../services/authService');

// 1. Send Verification
exports.sendVerification = async (req, res) => {
  try {
    const data = await authService.sendVerification(req.body.email);

    res.status(200).json({
      status: "success",
      message: "Verification code sent to email",
      data
    });
  } catch (err) {
    res.status(400).json({
      status: "error",
      message: err.message
    });
  }
};


// 2. Verify OTP
exports.verifyOtp = async (req, res) => {
  try {
    const user = await authService.verifyOtp(
      req.body.email,
      req.body.code
    );

    res.status(200).json({
      status: "success",
      message: "Email verified successfully",
      data: { user }
    });
  } catch (err) {
    res.status(400).json({
      status: "error",
      message: err.message
    });
  }
};


// 3. Complete Account Setup
exports.completeAccountSetup = async (req, res) => {
  try {
    const user = await authService.completeAccountSetup(
      req.body.email,
      req.body.fullName,
      req.body.password
    );

    res.status(200).json({
      status: "success",
      message: "Account setup complete",
      data: { user }
    });
  } catch (err) {
    res.status(400).json({
      status: "error",
      message: err.message
    });
  }
};


// 4. Login
exports.login = async (req, res) => {
  try {
    const { user, token } = await authService.login(
      req.body.email,
      req.body.password
    );

    res.status(200).json({
      status: "success",
      message: "Login successful",
      data: { token, user }
    });
  } catch (err) {
    res.status(400).json({
      status: "error",
      message: err.message
    });
  }
};


// 5. Get Current User (/me)
exports.getCurrentUser = async (req, res) => {
  try {
    const user = await authService.getCurrentUser(req.user.userId);

    res.status(200).json({
      status: "success",
      data: user
    });
  } catch (err) {
    res.status(401).json({
      status: "error",
      message: err.message
    });
  }
};

// 6. Complete Store Info
exports.completeStoreInfo = async (req, res) => {
  try {
    const data = await authService.completeStoreInfo(
      req.user.userId,
      req.body.siteName
    );

    res.status(200).json({
      status: "success",
      message: "Store info saved",
      data
    });
  } catch (err) {
    res.status(400).json({
      status: "error",
      message: err.message
    });
  }
};


// 7. Complete Work Type
exports.completeWorkType = async (req, res) => {
  try {
    const data = await authService.completeWorkType(
      req.user.userId,
      req.body.workType
    );

    res.status(200).json({
      status: "success",
      message: "Work type saved",
      data
    });
  } catch (err) {
    res.status(400).json({
      status: "error",
      message: err.message
    });
  }
};


// 8. Select Template
exports.selectTemplate = async (req, res) => {
  try {
    const data = await authService.selectTemplate(
      req.user.userId,
      req.body.template
    );

    res.status(200).json({
      status: "success",
      message: "Template selected",
      data
    });
  } catch (err) {
    res.status(400).json({
      status: "error",
      message: err.message
    });
  }
};