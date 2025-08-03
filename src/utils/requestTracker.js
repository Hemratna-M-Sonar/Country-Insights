let requestCount = 0;

export const incrementCount = () => {
    requestCount++;
}

export const getRequestCount = () => {
    return requestCount;
}