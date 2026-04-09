const aiService = require('./aiService');

exports.analyzeBug = async (title, description) => {
  const prompt = `Analyze bug severity:
  Title: ${title}
  Description: ${description}`;

  const result = await aiService.callAI(prompt);

  return {
    severity: result.severity,
    confidence: result.confidence
  };
};