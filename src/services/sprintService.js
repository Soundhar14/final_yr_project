const Sprint = require('../models/Sprint');
const Issue = require('../models/Issue');
const Project = require('../models/Project');
const { sprintSchema } = require('../utils/validators');
const sprintPlanning = require('./sprintPlanning');

exports.createSprint = async (data) => {
  const { error, value } = sprintSchema.validate(data);
  if (error) throw new Error(error.details[0].message);

  return Sprint.create(value);
};

exports.getSprints = async (projectId) => {
  return Sprint.find({ project: projectId })
    .populate('issues')
    .populate('project');
};

exports.generatePlan = async (sprintId) => {
  const sprint = await Sprint.findById(sprintId).populate('project');

  if (!sprint) throw new Error("Sprint not found");

  // Get backlog issues
  const backlog = await Issue.find({
    project: sprint.project._id,
    sprint: { $exists: false }
  });

  const days = Math.ceil(
    (sprint.endDate - sprint.startDate) / (1000 * 60 * 60 * 24)
  );

  await Notification.create({
    user: "demoUser",
    message: `Sprint created: ${value.name}`
  });

  await Notification.create({
    user: "demoUser",
    message: `Sprint plan generated`
  });

  const teamSize = 3; // mock for now

  const plan = await sprintPlanning.generatePlan(backlog, teamSize, days);

  sprint.aiPlanningData = {
    recommendations: plan.recommendations,
    estimatedCapacity: plan.estimatedCapacity,
    plannedAt: new Date()
  };

  return sprint.save();
};

exports.addIssueToSprint = async (sprintId, issueId) => {
  return Sprint.findByIdAndUpdate(
    sprintId,
    { $addToSet: { issues: issueId } },
    { new: true }
  );
};