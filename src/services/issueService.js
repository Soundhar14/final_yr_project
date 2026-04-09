const Issue = require('../models/Issue');
const Project = require('../models/Project');
const Notification = require('../models/Notification');

const { issueSchema } = require('../utils/validators');
const bugDetection = require('./bugDetection');
const { getIO } = require('../socket');

// ✅ CREATE ISSUE
exports.createIssue = async (data, userId) => {
  // Validate
  const { error, value } = issueSchema.validate(data);
  if (error) throw new Error(error.details[0].message);

  // Check project
  const project = await Project.findById(value.project);
  if (!project) throw new Error("Project not found");

  // Generate issue key
  const count = await Issue.countDocuments({ project: value.project });

  const issue = new Issue({
    ...value,
    key: `${project.key}-${count + 1}`,
    reporter: userId
  });

  // 🧠 AI Bug Detection
  if (value.type === "Bug") {
    const analysis = await bugDetection.analyzeBug(
      value.title,
      value.description
    );

    issue.severity = analysis.severity;
    issue.aiMetadata = {
      isBugDetected: true,
      confidence: analysis.confidence,
      analyzedAt: new Date()
    };
  }

  // ✅ Save issue FIRST
  const savedIssue = await issue.save();

  // 🔔 Create notification AFTER save
  await Notification.create({
    user: userId,
    message: `New issue created: ${savedIssue.title}`
  });

  // ⚡ Emit real-time event AFTER everything
  getIO().emit('issueCreated', savedIssue);

  return savedIssue;
};

// ✅ GET ALL ISSUES
exports.getIssues = async (filters) => {
  return Issue.find(filters).populate('project');
};

// ✅ GET SINGLE ISSUE
exports.getIssueById = async (id) => {
  const issue = await Issue.findById(id).populate('project');
  if (!issue) throw new Error("Issue not found");
  return issue;
};

// ✅ UPDATE ISSUE
exports.updateIssue = async (id, data) => {
  const updated = await Issue.findByIdAndUpdate(id, data, { new: true });
  if (!updated) throw new Error("Issue not found");
  return updated;
};

// ✅ DELETE ISSUE
exports.deleteIssue = async (id) => {
  const deleted = await Issue.findByIdAndDelete(id);
  if (!deleted) throw new Error("Issue not found");
  return deleted;
};