function AnswerCard({
answer
}) {

if(!answer)
return null;

return(

<div className="card">

<h3>
Answer
</h3>

<p>
{answer}
</p>

</div>

);

}

export default AnswerCard;