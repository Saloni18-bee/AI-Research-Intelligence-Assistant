import { useState } from "react";

import {
askQuestion
}
from "../api/queryApi";

function QuestionForm({

setAnswer

}) {

const [question,setQuestion] =
useState("");

const handleAsk =
async()=>{

const result =
await askQuestion(
question
);

setAnswer(
result.answer
);

};

return(

<div className="card">

<h3>
Ask Question
</h3>

<input
type="text"
value={question}
onChange={(e)=>
setQuestion(
e.target.value
)
}
placeholder="Ask about uploaded papers"
/>

<button
onClick={handleAsk}
>
Ask
</button>

</div>

);

}

export default QuestionForm;