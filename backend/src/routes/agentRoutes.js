import express from "express";

import {
summary,
gaps,
recommendations,
compare
}
from "../controllers/agentController.js";

const router =
express.Router();

router.post(
"/summary",
summary
);

router.post(
"/gaps",
gaps
);

router.post(
"/recommendations",
recommendations
);

router.post(
"/compare",
compare
);

export default router;