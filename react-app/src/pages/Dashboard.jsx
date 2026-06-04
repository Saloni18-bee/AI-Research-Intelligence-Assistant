import { useState } from "react";

import Navbar
from "../components/Navbar";

import UploadForm
from "../components/UploadForm";

import DocumentList
from "../components/DocumentList";

import QuestionForm
from "../components/QuestionForm";

import AnswerCard
from "../components/AnswerCard";

import AgentActions
from "../components/AgentActions";

function Dashboard() {

const [documents,setDocuments] =
useState([]);

const [answer,setAnswer] =
useState("");

const [agentResult,
setAgentResult] =
useState("");

return(

<div>

<Navbar/>

<div className="container">

<UploadForm/>

<DocumentList
documents={documents}
/>

<QuestionForm
setAnswer={setAnswer}
/>

<AnswerCard
answer={answer}
/>

<AgentActions
text={answer}
setResult={
setAgentResult
}
/>

{
agentResult &&
<div className="card">

<h3>
Agent Result
</h3>

<p>
{agentResult}
</p>

</div>
}

</div>

</div>

);

}

export default Dashboard;