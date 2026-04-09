const issueService = require('../services/issueService');


// ✅ CREATE ISSUE
exports.createIssue = async (req, res) => {
  try {
    const issue = await issueService.createIssue(
      req.user.userId,
      req.params.projectId,
      req.body
    );

    res.status(201).json({
      status: 'success',
      data: issue
    });
  } catch (err) {
    res.status(400).json({
      status: 'error',
      message: err.message
    });
  }
};



// ✅ GET ISSUES
exports.getIssues = async (req, res) => {
  try {
    const result = await issueService.getIssues(
      req.params.projectId,
      req.query
    );

    res.json({
      status: 'success',
      data: result.issues,
      pagination: result.pagination
    });
  } catch (err) {
    res.status(400).json({
      status: 'error',
      message: err.message
    });
  }
};



// ✅ GET ISSUE DETAILS
exports.getIssue = async (req, res) => {
  try {
    const issue = await issueService.getIssueById(
      req.params.projectId,
      req.params.issueId
    );

    res.json({
      status: 'success',
      data: issue
    });
  } catch (err) {
    res.status(404).json({
      status: 'error',
      message: err.message
    });
  }
};



// ✅ UPDATE ISSUE
exports.updateIssue = async (req, res) => {
  try {
    const issue = await issueService.updateIssue(
      req.user.userId,
      req.params.issueId,
      req.body
    );

    res.json({
      status: 'success',
      data: issue
    });
  } catch (err) {
    res.status(400).json({
      status: 'error',
      message: err.message
    });
  }
};



// ✅ ADD COMMENT
exports.addComment = async (req, res) => {
  try {
    const comment = await issueService.addComment(
      req.user.userId,
      req.params.issueId,
      req.body.content
    );

    res.status(201).json({
      status: 'success',
      data: comment
    });
  } catch (err) {
    res.status(400).json({
      status: 'error',
      message: err.message
    });
  }
};



// ✅ ADD WATCHER
exports.addWatcher = async (req, res) => {
  try {
    const issue = await issueService.addWatcher(
      req.user.userId,
      req.params.issueId
    );

    res.json({
      status: 'success',
      data: issue
    });
  } catch (err) {
    res.status(400).json({
      status: 'error',
      message: err.message
    });
  }
};



// ✅ REMOVE WATCHER
exports.removeWatcher = async (req, res) => {
  try {
    const issue = await issueService.removeWatcher(
      req.user.userId,
      req.params.issueId
    );

    res.json({
      status: 'success',
      data: issue
    });
  } catch (err) {
    res.status(400).json({
      status: 'error',
      message: err.message
    });
  }
};



// ✅ ADD ATTACHMENT
exports.addAttachment = async (req, res) => {
  try {
    const attachment = await issueService.addAttachment(
      req.user.userId,
      req.params.issueId,
      req.file
    );

    res.status(201).json({
      status: 'success',
      data: attachment
    });
  } catch (err) {
    res.status(400).json({
      status: 'error',
      message: err.message
    });
  }
};

exports.uploadAttachment = async (req, res) => {
  try {
    const file = req.file;

    const attachment = await issueService.addAttachment(
      req.user.userId,
      req.params.issueId,
      file
    );

    res.status(201).json({
      status: 'success',
      data: attachment
    });
  } catch (err) {
    res.status(400).json({
      status: 'error',
      message: err.message
    });
  }
};