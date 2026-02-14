const { generateResume } = require("../services/groqService");

const resumeController = {
  create: async (req, res) => {
    try {
      const aiSummary = await generateResume(req.body);
      
      return res.status(201).json({
        message: "AI resume generated successfully",
        resume: { ...req.body, summary: aiSummary }
      });
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  }
};

module.exports = resumeController;

  