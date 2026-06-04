import model from "../config/gemini.js";

export const createEmbedding = async (
    text
) => {

    return Array.from(
        { length: 768 },
        () => Math.random()
    );
};