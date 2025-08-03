import axios from "axios";

const baseUrl = 'https://restcountries.com/v3.1';
const maxRetries = 3;
const delay = 1000;

const sleep = (ms) => {
    return new Promise((resolve, reject) => {
        setTimeout(resolve, ms)
    })
}

const makeRequestWithRetry = async (url, retries = maxRetries) => {
    
    for (let attempt = 1; attempt <= retries; attempt++) {

        try {

            console.log(`Attempt: ${attempt}/${maxRetries}`);
            const response = await axios.get(url, {
                timeout: 3000
            });

            if (response.status >= 200 && response.status < 300){
                console.log(`request successful`);
                return response.data;
            }

            throw new Error(`HTTP ${response.status}: ${response.statusText}`)

            
        } catch (error) {
            console.log(`Attempt ${attempt} failed: ${error.message}`);
            if (attempt === maxRetries) {
                throw new Error(`Failed after ${maxRetries} attempts: ${error.message}`);
            }

            const callDelay = delay * Math.pow(2, attempt-1);
            console.log(`Waiting for ${callDelay} ms for next attempt`);
            await sleep(callDelay);
        }
    }
}

export const fetchCountriesWithRetry = async (region) => {
    const url = `${baseUrl}/region/${encodeURIComponent(region)}`;
    return await makeRequestWithRetry(url);
}

export const fetchCountryDetailsWithRetry = async (countryCode) => {
    const url = `${baseUrl}/alpha/${encodeURIComponent(countryCode)}`;
    const data = await makeRequestWithRetry(url);
    return Array.isArray(data) ? data[0] : data;
}