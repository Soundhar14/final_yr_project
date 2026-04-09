const Issue = require('../models/Issue');

exports.getStats = async (req, res) => {
  try {
    const total = await Issue.countDocuments();
    const bugs = await Issue.countDocuments({ type: 'Bug' });
    const done = await Issue.countDocuments({ status: 'Done' });

    res.json({
      total,
      bugs,
      done
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};