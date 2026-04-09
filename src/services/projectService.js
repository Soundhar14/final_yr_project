const Project = require('../models/Project');
const Notification = require('../models/Notification'); // ✅ add this
const { projectSchema } = require('../utils/validators');
const { generateProjectKey } = require('../utils/helpers');

exports.createProject = async (data, userId) => {
  // Validate
  const { error, value } = projectSchema.validate(data);
  if (error) throw new Error(error.details[0].message);

  // Generate key
  const key = generateProjectKey(value.name);

  const project = new Project({
    ...value,
    key,
    lead: userId,
    members: [userId]
  });

  const savedProject = await project.save();

  // ✅ MOVE notification here
  await Notification.create({
    user: userId,
    message: `Project created: ${savedProject.name}`
  });

  return savedProject;
};