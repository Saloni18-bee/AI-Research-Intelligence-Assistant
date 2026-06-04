import {
generateSummary
}
from "../services/summaryAgent.js";

import {
identifyGaps
}
from "../services/gapAgent.js";

import {
recommendResearch
}
from "../services/recommendationAgent.js";

import {
comparePapers
}
from "../services/compareAgent.js";

export const summary =
async(req,res)=>{

const result=
await generateSummary(
req.body.text
);

res.json({result});

};

export const gaps =
async(req,res)=>{

const result=
await identifyGaps(
req.body.text
);

res.json({result});

};

export const recommendations =
async(req,res)=>{

const result=
await recommendResearch(
req.body.text
);

res.json({result});

};

export const compare =
async(req,res)=>{

const result=
await comparePapers(
req.body.text
);

res.json({result});

};