import { incrementCount } from "../utils/requestTracker.js";

export const requestCounter = (req, res, next) => {
    incrementCount();
    next();
}