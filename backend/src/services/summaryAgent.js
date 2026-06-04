import model from "../config/gemini.js";

export const generateSummary =
async(text)=>{

const prompt=
`
Summarize:

${text}
`;

const result=
await model.generateContent(
prompt
);

return result.response.text();

}