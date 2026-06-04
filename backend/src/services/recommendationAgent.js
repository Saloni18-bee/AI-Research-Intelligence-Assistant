import model from "../config/gemini.js";

export const recommendResearch =
async(text)=>{

const prompt=
`
Suggest future research:

${text}
`;

const result=
await model.generateContent(
prompt
);

return result.response.text();

}