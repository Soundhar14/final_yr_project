const Notification = require('../models/Notification');

exports.createNotification = async ({
  user,
  type,
  message,
  issue,
  project
}) => {
  return await Notification.create({
    user,
    type,
    message,
    issue,
    project
  });
};

// Get notifications
exports.getNotifications = async (userId) => {
  return await Notification.find({ user: userId })
    .sort({ createdAt: -1 })
    .limit(50)
    .populate('issue', 'title')
    .populate('project', 'name');
};

// Mark as read
exports.markAsRead = async (notificationId, userId) => {
  return await Notification.findOneAndUpdate(
    { _id: notificationId, user: userId },
    { isRead: true },
    { new: true }
  );
};