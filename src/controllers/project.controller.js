const projectService = require('../services/projectService');

exports.createProject = async (req, res) => {
  try {
    const project = await projectService.createProject(
      req.body,
      req.user?.userId || "demoUser"
    );

    res.status(201).json({ status: 'success', data: project });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
};

exports.getProjects = async (req, res) => {
  try {
    const projects = await projectService.getProjects(
      req.user?.userId || "demoUser"
    );

    res.json({ status: 'success', data: projects });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getProjectById = async (req, res) => {
  try {
    const project = await projectService.getProjectById(req.params.id);
    res.json({ status: 'success', data: project });
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

exports.updateProject = async (req, res) => {
  try {
    const project = await projectService.updateProject(
      req.params.id,
      req.body
    );
    res.json({ status: 'success', data: project });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteProject = async (req, res) => {
  try {
    await projectService.deleteProject(req.params.id);
    res.json({ status: 'success', message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};