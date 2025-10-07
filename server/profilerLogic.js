require('dotenv').config();

const Groq = require('groq-sdk');

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});


const parseSurveyText = (text) => {
  const answers = { age: null, smoker: null, exercise: null, diet: null };
  const ageMatch = text.match(/age:\s*(\d+)/i);
  if (ageMatch) answers.age = parseInt(ageMatch[1], 10);
  if (/smoker:/i.test(text)) {
    answers.smoker = /smoker:\s*yes/i.test(text);
  }
  const exerciseMatch = text.match(/exercise:\s*(\w+)/i);
  if (exerciseMatch) answers.exercise = exerciseMatch[1].toLowerCase();
  const dietMatch = text.match(/diet:\s*(\w+\s*\w*)/i);
  if (dietMatch) answers.diet = dietMatch[1].toLowerCase().trim();
  console.log("Parsed Answers:", answers);
  return answers;
};

const calculateRiskProfile = (answers) => {
  let score = 0;
  const factors = [], rationale = [];
  if (answers.smoker) { score += 30; factors.push("smoking"); rationale.push("Smoking is a major health risk."); }
  if (answers.exercise === 'rarely') { score += 25; factors.push("low exercise"); rationale.push("A sedentary lifestyle is a risk factor."); }
  if (answers.diet === 'high sugar') { score += 20; factors.push("poor diet"); rationale.push("A high-sugar diet can lead to health issues."); }
  let risk_level = "low";
  if (score >= 50) risk_level = "high";
  else if (score >= 25) risk_level = "medium";
  return { risk_level, score, factors, rationale };
};


const getAiRecommendations = async (factors) => {
  if (factors.length === 0) {
    return ["You have a healthy lifestyle! Keep up the great work."];
  }

  const prompt = `Based on these health risk factors: ${factors.join(', ')}. 
    Generate 2-3 simple, non-diagnostic recommendations.
    IMPORTANT: Return ONLY a valid JSON array of strings, like this: ["Recommendation 1", "Recommendation 2"]`;

  try {
    console.log("Attempting to get recommendations from Groq API...");

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
      model: 'llama-3.1-8b-instant', 
      temperature: 0.7,
      max_tokens: 150,
    });

    const text = chatCompletion.choices[0]?.message?.content || "";
    console.log("Groq Raw Response:", text);
    return JSON.parse(text);

  } catch (error) {
    console.error("Error calling Groq API:", error);
    return ["Error generating AI recommendations.", "General advice: maintain a balanced diet and stay active."];
  }
};

module.exports = {
  parseSurveyText,
  calculateRiskProfile,
  getAiRecommendations,
};

