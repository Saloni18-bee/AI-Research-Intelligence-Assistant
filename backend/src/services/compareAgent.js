import model from "../config/gemini.js";

export const comparePapers =
async(text)=>{

const prompt=
`
Compare papers:

${text}
`;

const result=
await model.generateContent(
prompt
);

return result.response.text();

}