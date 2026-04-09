exports.callAI = async (prompt) => {
  console.log("🤖 AI CALLED:", prompt);

  return {
    severity: "High",
    confidence: 90
  };
};