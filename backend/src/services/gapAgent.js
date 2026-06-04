import model from "../config/gemini.js";

export const identifyGaps =
async(text)=>{

const prompt=
`
Find research gaps:

${text}
`;

const result=
await model.generateContent(
prompt
);

return result.response.text();

}