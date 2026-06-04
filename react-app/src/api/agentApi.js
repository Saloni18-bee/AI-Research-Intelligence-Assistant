import api from "./axios";

export const getSummary =
(text)=>
api.post(
"/agent/summary",
{ text }
);

export const getGaps =
(text)=>
api.post(
"/agent/gaps",
{ text }
);

export const getRecommendations =
(text)=>
api.post(
"/agent/recommendations",
{ text }
);

export const comparePapers =
(text)=>
api.post(
"/agent/compare",
{ text }
);