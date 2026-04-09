const projectService = require('../services/projectService');

exports.createProject = async (req, res) => {
  try {
    const project = await projectService.createProject(
      req.user.userId,
      req.body
    );

    res.status(201).json({
      status: 'success',
      data: project
    });
  } catch (err) {
    res.status(400).json({
      status: 'error',
      message: err.message
    });
  }
};

exports.getProjects = async (req, res) => {
  const projects = await projectService.getProjects(
    req.user.userId
  );

  res.json({
    status: 'success',
    data: projects
  });
};