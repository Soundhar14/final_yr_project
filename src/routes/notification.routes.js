const router = require('express').Router();
const controller = require('../controllers/notification.controller');
const { authMiddleware } = require('../middleware/authMiddleware');

router.get('/', authMiddleware, controller.getNotifications);

router.put('/:id/read', authMiddleware, controller.markAsRead);

module.exports = router;