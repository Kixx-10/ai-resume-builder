const Groq = require("groq-sdk");

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const generateResume = async (userData) => {
  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `You are a professional resume writer. 
              Rewrite the summary to be professional and ATS-friendly.
              STRICTLY provide ONLY the rewritten text. 
              Do not include introductory remarks like 'Here is the summary' or 'Certainly'.
              Return the raw content only.`
        },
        {
          role: "user",
          content: `Job Title: ${userData.jobTitle}\nSkills: ${userData.skills}\nSummary: ${userData.summary}`
        }
      ],
      model: "llama-3.3-70b-versatile", 
    });

    return chatCompletion.choices[0].message.content;
  } catch (error) {
    console.error("Groq API Error:", error.message);
    throw new Error("AI Generation failed. Please try again.");
  }
};

module.exports = { generateResume };