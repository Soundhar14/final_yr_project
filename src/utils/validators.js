const Joi = require('joi');

exports.projectSchema = Joi.object({
  name: Joi.string().min(3).max(100).required(),
  description: Joi.string().allow('').optional(),
  lead: Joi.string().required()
});

exports.issueSchema = Joi.object({
  project: Joi.string().required(),
  title: Joi.string().min(5).required(),
  description: Joi.string().allow('').optional(),
  type: Joi.string().valid('Bug', 'Task', 'Feature').required(),
  priority: Joi.string().valid('Low', 'Medium', 'High', 'Critical')
});

exports.sprintSchema = Joi.object({
  project: Joi.string().required(),
  name: Joi.string().required(),
  startDate: Joi.date().required(),
  endDate: Joi.date().required()
});