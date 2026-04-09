const crypto = require('crypto');

// Generate Project Key (e.g., "My Project" → "MP")
exports.generateProjectKey = (name) => {
  return name
    .split(" ")
    .map(word => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 4);
};

// Generate Issue Key (e.g., PROJ-1)
exports.generateIssueKey = async (projectKey, count) => {
  return `${projectKey}-${count + 1}`;
};

// Standard API response
exports.formatResponse = (data, message = "success") => {
  return {
    status: "success",
    message,
    data
  };
};