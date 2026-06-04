import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import documentRoutes from "./routes/documentRoutes.js";
import queryRoutes from "./routes/queryRoutes.js";
import agentRoutes from "./routes/agentRoutes.js";

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

app.use("/documents", documentRoutes);
app.use("/query", queryRoutes);
app.use("/agent", agentRoutes);

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK"
    });
});

export default app;