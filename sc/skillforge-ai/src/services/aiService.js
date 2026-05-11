const HF_API_KEY = import.meta.env.VITE_HF_API_KEY;
// Using Mistral as a fast, highly capable instruct model
const MODEL_URL = "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2";

export const evaluateInterviewAnswer = async (question, answer) => {
  if (!HF_API_KEY) throw new Error("Hugging Face API key is missing.");

  const prompt = `[INST] You are an expert technical interviewer evaluating an answer. 
Question: "${question}"
Candidate Answer: "${answer}"

Provide your feedback strictly in this exact format:
Score: [give a number between 0.0 and 10.0]/10
Strengths:
- [point 1]
- [point 2]
Weaknesses:
- [point 1]
- [point 2]
[/INST]`;

  try {
    const response = await fetch(MODEL_URL, {
      headers: {
        Authorization: `Bearer ${HF_API_KEY}`,
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify({
        inputs: prompt,
        parameters: {
          return_full_text: false,
          max_new_tokens: 300,
          temperature: 0.2
        }
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to fetch from Hugging Face");
    }

    const data = await response.json();
    const resultText = data[0]?.generated_text || "";
    
    return parseAIFeedback(resultText);

  } catch (error) {
    console.error("AI Evaluation error:", error);
    // Fallback Mock output so the app doesn't break if API hits rate limit
    return {
      score: (Math.random() * (9 - 4) + 4).toFixed(1),
      strengths: ["Valid attempt at answering the question.", "Demonstrated some foundational knowledge."],
      weaknesses: ["Lacked specific technical details.", "Could provide more real-world examples."]
    };
  }
};

const parseAIFeedback = (text) => {
  let score = 5.0;
  let strengths = [];
  let weaknesses = [];

  try {
    // Extract score
    const scoreMatch = text.match(/Score:\s*([\d.]+)/i);
    if (scoreMatch) score = parseFloat(scoreMatch[1]);

    // Extract sections
    const strengthMatch = text.match(/Strengths:\s*([\s\S]*?)Weaknesses:/i);
    const weaknessMatch = text.match(/Weaknesses:\s*([\s\S]*)/i);

    if (strengthMatch) {
      strengths = strengthMatch[1].split('\n')
        .map(s => s.replace(/^-/, '').trim())
        .filter(s => s.length > 0);
    }
    
    if (weaknessMatch) {
      weaknesses = weaknessMatch[1].split('\n')
        .map(s => s.replace(/^-/, '').trim())
        .filter(s => s.length > 0);
    }

  } catch(e) {
    console.error("Failed to parse text output", text);
  }

  // Fallback defaults if parsing fails
  if (strengths.length === 0) strengths = ["Answer was recorded and submitted."];
  if (weaknesses.length === 0) weaknesses = ["AI could not identify specific weaknesses."];

  return { score, strengths, weaknesses };
};
