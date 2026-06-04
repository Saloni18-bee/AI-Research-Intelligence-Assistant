function DocumentList({
documents
}) {

return(

<div className="card">

<h3>
Uploaded Documents
</h3>

<ul>

{
documents.map(
(doc,index)=>(
<li key={index}>
{doc}
</li>
)
)
}

</ul>

</div>

);

}

export default DocumentList;