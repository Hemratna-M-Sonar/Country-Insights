import NodeCache from "node-cache";

export const cache = new NodeCache({
    stdTTL: 300, // 5 minutes - 300 seconds
    checkperiod: 60,
    useClones: false
})

cache.on('set', (key, val) => {
    console.log("Cache SET: ", key);
});
cache.on('get', (key, val) => {
    console.log("Cache GET: ", key);
});
cache.on('expired', (key, val) => {
    console.log("Cache EXPIRED: ", key);
});