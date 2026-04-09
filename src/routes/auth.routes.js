const router = require('express').Router();
const authController = require('../controllers/auth.controller');
const { authMiddleware } = require('../middleware/authMiddleware');

// ✅ Phase 1 - Auth Flow
router.post('/send-verification', authController.sendVerification);
router.post('/verify-otp', authController.verifyOtp);
router.post('/complete-account-setup', authController.completeAccountSetup);
router.post('/login', authController.login);

// Onboarding (Protected)
router.post('/complete-store-info', authMiddleware, authController.completeStoreInfo);
router.post('/complete-work-type', authMiddleware, authController.completeWorkType);
router.post('/select-template', authMiddleware, authController.selectTemplate);

// ✅ Protected Route
router.get('/me', authMiddleware, authController.getCurrentUser);

module.exports = router;