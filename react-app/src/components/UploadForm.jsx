import { useState } from "react";

import {
uploadDocument
}
from "../api/documentApi";

function UploadForm() {

const [file,setFile] =
useState(null);

const [message,setMessage] =
useState("");

const handleUpload =
async()=>{

if(!file) return;

try{

const result =
await uploadDocument(
file
);

setMessage(
`Uploaded ${result.document.fileName}`
);

}catch(err){

setMessage(
"Upload Failed"
);

}

};

return(
<div className="card">

<h3>
Upload Document
</h3>

<input
type="file"
onChange={(e)=>
setFile(
e.target.files[0]
)
}
/>

<button
onClick={handleUpload}
>
Upload
</button>

<p>{message}</p>

</div>
);

}

export default UploadForm;