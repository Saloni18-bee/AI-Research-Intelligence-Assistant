import model from "../config/gemini.js";

export const askQuestion = async (
    req,
    res
) => {

    const { question } =
        req.body;

    const prompt = `
    Answer:
    ${question}
    `;

    const result =
        await model.generateContent(
            prompt
        );

    res.json({
        answer:
            result.response.text()
    });
};