const Issue = require('../models/Issue');
const Project = require('../models/Project');
const Comment = require('../models/Comment');
const notificationService = require('./notificationService');


// ✅ CREATE ISSUE
exports.createIssue = async (userId, projectId, data) => {
  const project = await Project.findById(projectId);

  if (!project) throw new Error('Project not found');

  const isMember = project.members.some(
    (m) => m.user.toString() === userId
  );

  if (!isMember) throw new Error('Not part of project');

  const issueCount = project.issueCount + 1;

  const issue = await Issue.create({
    ...data,
    key: `${project.key}-${issueCount}`,
    reporter: userId,
    project: projectId,
    activityLog: [
      {
        action: 'created',
        changedBy: userId
      }
    ]
  });

  if (issue.assignee) {
    await notificationService.createNotification({
      user: issue.assignee,
      type: 'ISSUE_ASSIGNED',
      message: `You were assigned to issue: ${issue.title}`,
      issue: issue._id,
      project: issue.project
    });
  }

  project.issueCount = issueCount;
  await project.save();

  return issue;
};



// ✅ GET ISSUES (FILTER + PAGINATION)
exports.getIssues = async (projectId, query) => {
  const filter = { project: projectId };

  if (query.status) filter.status = query.status;
  if (query.priority) filter.priority = query.priority;
  if (query.assignee) filter.assignee = query.assignee;

  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 20;

  const issues = await Issue.find(filter)
    .skip((page - 1) * limit)
    .limit(limit)
    .populate('assignee', 'fullName');

  const total = await Issue.countDocuments(filter);

  return {
    issues,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  };
};



// ✅ GET ISSUE DETAILS
exports.getIssueById = async (projectId, issueId) => {
  const issue = await Issue.findOne({
    _id: issueId,
    project: projectId
  });

  if (!issue) throw new Error('Issue not found');

  return issue
    .populate('assignee reporter', 'fullName email')
    .populate('watchers', 'fullName')
    .populate({
      path: 'comments',
      populate: { path: 'author', select: 'fullName' }
    })
    .populate('activityLog.changedBy', 'fullName');
};



// ✅ UPDATE ISSUE (WITH TRACKING)
exports.updateIssue = async (userId, issueId, data) => {
  const issue = await Issue.findById(issueId);

  if (!issue) throw new Error('Issue not found');

  const updates = [];

  if (data.status && data.status !== issue.status) {
    updates.push({
      action: 'status_changed',
      details: {
        from: issue.status,
        to: data.status
      },
      changedBy: userId
    });
  }

  if (data.priority && data.priority !== issue.priority) {
    updates.push({
      action: 'priority_changed',
      details: {
        from: issue.priority,
        to: data.priority
      },
      changedBy: userId
    });
  }

  if (data.assignee && data.assignee.toString() !== issue.assignee?.toString()) {
    updates.push({
      action: 'assignee_changed',
      details: {
        from: issue.assignee,
        to: data.assignee
      },
      changedBy: userId
    });
  }

  if (updatedIssue.status !== oldStatus) {
    await notificationService.createNotification({
      user: updatedIssue.reporter,
      type: 'STATUS_CHANGED',
      message: `Issue status updated: ${updatedIssue.title} → ${updatedIssue.status}`,
      issue: updatedIssue._id,
      project: updatedIssue.project
    });
  }

  Object.assign(issue, data);

  issue.activityLog.push(...updates);

  await issue.save();

  return issue;
};



// ✅ ADD COMMENT
exports.addComment = async (userId, issueId, content) => {
  const issue = await Issue.findById(issueId);
  if (!issue) throw new Error('Issue not found');

  const comment = await Comment.create({
    issue: issueId,
    author: userId,
    content
  });

  issue.comments.push(comment._id);

  issue.activityLog.push({
    action: 'comment_added',
    changedBy: userId
  });

  await notificationService.createNotification({
    user: issue.assignee,
    type: 'COMMENT_ADDED',
    message: `New comment on issue: ${issue.title}`,
    issue: issue._id,
    project: issue.project
  });

  await issue.save();

  return comment;
};



// ✅ ADD WATCHER
exports.addWatcher = async (userId, issueId) => {
  const issue = await Issue.findById(issueId);
  if (!issue) throw new Error('Issue not found');

  if (!issue.watchers.includes(userId)) {
    issue.watchers.push(userId);

    issue.activityLog.push({
      action: 'watcher_added',
      changedBy: userId
    });

    await issue.save();
  }

  return issue;
};



// ✅ REMOVE WATCHER
exports.removeWatcher = async (userId, issueId) => {
  const issue = await Issue.findById(issueId);
  if (!issue) throw new Error('Issue not found');

  issue.watchers = issue.watchers.filter(
    (id) => id.toString() !== userId
  );

  issue.activityLog.push({
    action: 'watcher_removed',
    changedBy: userId
  });

  await issue.save();

  return issue;
};



// ✅ ADD ATTACHMENT (multer file assumed)
exports.addAttachment = async (userId, issueId, file) => {
  if (!file) throw new Error('File is required');

  const issue = await Issue.findById(issueId);
  if (!issue) throw new Error('Issue not found');

  const attachment = {
    fileName: file.originalname,
    url: file.path,
    uploadedBy: userId
  };

  issue.attachments.push(attachment);
  await issue.save();

  return attachment;
};