const { generateMockCode } = require("./mockSnippets");

function generateCodeHandler(req, res) {
  // Accept either prompt only or prompt + language
  const prompt = req.body.prompt;
  const language = req.body.language || "javascript"; // default

  if (!prompt || !prompt.trim()) {
    return res.status(400).json({
      error: "Prompt is required"
    });
  }

  const code = generateMockCode(prompt, language);

  res.json({
    status: "success",
    code,
    language,
    engine: "MockCopilot-v1"
  });
}

module.exports = { generateCodeHandler };
