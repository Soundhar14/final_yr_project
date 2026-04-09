const notificationService = require('../services/notificationService');

// GET notifications
exports.getNotifications = async (req, res) => {
  try {
    const data = await notificationService.getNotifications(req.user.userId);

    res.json({
      success: true,
      data
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// MARK AS READ
exports.markAsRead = async (req, res) => {
  try {
    const data = await notificationService.markAsRead(
      req.params.id,
      req.user.userId
    );

    res.json({
      success: true,
      data
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};