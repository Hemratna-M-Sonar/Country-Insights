import express from "express";
// import dotenv from "dotenv";

import { getRegionInsights } from "./src/controllers/regionController.js";
import { getHealth } from "./src/controllers/healthController.js";
import {requestCounter} from "./src/middleware/requestCounter.js";
import {errorHandler} from "./src/middleware/errorHandler.js";

// dotenv.config()

const app = express()
const port = 3000;

// middlewares
app.use(express.json())
app.use(errorHandler);

// routes
app.get('/region-insights', requestCounter,  getRegionInsights);
app.get('/health', getHealth);

app.use((req, res) => {
    res.status(404).json({
        error: "Endpoint not found"
    })
})

app.listen(port, () => {
    console.log("Server running...");    
})

export default app;