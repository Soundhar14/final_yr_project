const aiService = require('./aiService');

exports.generatePlan = async (issues, teamSize, days) => {
  const prompt = `
Sprint Planning:
Team size: ${teamSize}
Days: ${days}
Issues: ${issues.map(i => i.title).join(', ')}
`;

  const result = await aiService.callAI(prompt);

  return {
    recommendations: issues.slice(0, 3).map(i => i.title), // mock
    estimatedCapacity: teamSize * days * 6
  };
};