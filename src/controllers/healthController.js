import {getRequestCount} from "../utils/requestTracker.js";

export const getHealth = (req, res) => {
    res.json({
        status: "ok",
        "requestsServed": getRequestCount()
    })
}

