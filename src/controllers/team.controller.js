const teamService = require('../services/teamService');

exports.createTeam = async (req, res) => {
  try {
    const team = await teamService.createTeam(req.user.userId, req.body);

    res.status(201).json({
      status: 'success',
      data: team
    });
  } catch (err) {
    res.status(400).json({
      status: 'error',
      message: err.message
    });
  }
};

exports.getTeams = async (req, res) => {
  const teams = await teamService.getUserTeams(req.user.userId);

  res.json({
    status: 'success',
    data: teams
  });
};

exports.getTeam = async (req, res) => {
  try {
    const team = await teamService.getTeamById(
      req.params.teamId,
      req.user.userId
    );

    res.json({
      status: 'success',
      data: team
    });
  } catch (err) {
    res.status(403).json({
      status: 'error',
      message: err.message
    });
  }
};

exports.addMember = async (req, res) => {
  try {
    const team = await teamService.addMember(
      req.params.teamId,
      req.user.userId,
      req.body.memberId,
      req.body.role
    );

    res.json({
      status: 'success',
      data: team
    });
  } catch (err) {
    res.status(400).json({
      status: 'error',
      message: err.message
    });
  }
};