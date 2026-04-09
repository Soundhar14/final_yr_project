const Project = require('../models/Project');
const Team = require('../models/Team');

exports.createProject = async (userId, data) => {
  const team = await Team.findById(data.team);

  if (!team) throw new Error('Team not found');

  // 🔐 check if user is team member
  const isMember = team.members.some(
    (m) => m.user.toString() === userId
  );

  if (!isMember) throw new Error('Not part of the team');

  const project = await Project.create({
    name: data.name,
    key: data.key,
    description: data.description,
    template: data.template,
    projectType: data.projectType,
    access: data.access,
    lead: userId,
    team: data.team,
    members: [
      {
        user: userId,
        role: 'admin'
      }
    ]
  });

  // 🔗 link project to team
  team.projects.push(project._id);
  await team.save();

  return project;
};

exports.getProjects = async (userId) => {
  return await Project.find({
    'members.user': userId
  })
    .populate('lead', 'fullName')
    .populate('team', 'name');
};