const Team = require('../models/Team');
const User = require('../models/User');

exports.createTeam = async (userId, data) => {
  const team = await Team.create({
    name: data.name,
    description: data.description,
    owner: userId,
    admins: [userId],
    members: [
      {
        user: userId,
        role: 'admin'
      }
    ],
    settings: data.settings || {}
  });

  // update user
  await User.findByIdAndUpdate(userId, {
    $push: {
      teamMemberships: team._id,
      createdTeams: team._id
    }
  });

  return team;
};

exports.getUserTeams = async (userId) => {
  return await Team.find({
    'members.user': userId
  }).populate('members.user', 'fullName email');
};

exports.getTeamById = async (teamId, userId) => {
  const team = await Team.findById(teamId)
    .populate('owner', 'fullName email')
    .populate('admins', 'fullName email')
    .populate('members.user', 'fullName email');

  if (!team) throw new Error('Team not found');

  // permission check
  const isMember = team.members.some(
    (m) => m.user._id.toString() === userId
  );

  if (!isMember) throw new Error('Access denied');

  return team;
};

exports.addMember = async (teamId, userId, memberId, role) => {
  const team = await Team.findById(teamId);

  if (!team) throw new Error('Team not found');

  // check admin
  const isAdmin = team.admins.includes(userId);

  if (!isAdmin) throw new Error('Only admin can add members');

  team.members.push({
    user: memberId,
    role: role || 'member'
  });

  if (role === 'admin') {
    team.admins.push(memberId);
  }

  await team.save();

  // update user
  await User.findByIdAndUpdate(memberId, {
    $push: { teamMemberships: teamId }
  });

  return team;
};