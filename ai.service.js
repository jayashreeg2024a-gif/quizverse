// src/services/ai.service.js

const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function generateQuiz(inputText) {
  try {
    const prompt = `
Generate a HIGH-QUALITY quiz from the following:

"${inputText}"

RULES:
- EXACTLY 10 MCQs
- EACH QUESTION MUST HAVE:
  "question": "",
  "options": ["","","",""],
  "correctAnswer": 0,
  "explanation": "",
  "difficulty": "Easy" | "Medium" | "Hard"

RETURN ONLY VALID JSON.
`;

    const completion = await client.chat.completions.create({
      model: "gpt-3.5-turbo-1106", // More reliable availability
      messages: [
        { role: "system", content: "You are a quiz generator. Return ONLY valid JSON matching the structure." },
        { role: "user", content: prompt }
      ],
      response_format: { type: "json_object" }
    });

    return JSON.parse(completion.choices[0].message.content);

  } catch (err) {
    console.error("AI Quiz Error:", err);
    throw new Error("AI quiz generation failed");
  }
}

module.exports = { generateQuiz };








