import {
getSummary,
getGaps,
getRecommendations
}
from "../api/agentApi";

function AgentActions({

text,
setResult

}) {

const summary =
async()=>{

const res =
await getSummary(
text
);

setResult(
res.data.result
);

};

const gaps =
async()=>{

const res =
await getGaps(
text
);

setResult(
res.data.result
);

};

const recommend =
async()=>{

const res =
await getRecommendations(
text
);

setResult(
res.data.result
);

};

return(

<div className="card">

<h3>
Agent Actions
</h3>

<button
onClick={summary}
>
Summary
</button>

<button
onClick={gaps}
>
Research Gaps
</button>

<button
onClick={recommend}
>
Recommendations
</button>

</div>

);

}

export default AgentActions;