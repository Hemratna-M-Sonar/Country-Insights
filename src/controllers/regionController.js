import {fetchCountriesWithRetry, fetchCountryDetailsWithRetry} from "../services/apiService.js";
import {filterAndGroupCountries, getTopCountriesByPopulation} from "../utils/dataProcessor.js";
import { cache } from "../utils/cache.js";

export const getRegionInsights = async (req, res, next) => {

    try {
        
        const {region} = req.query;
        if (!region) {
            res.status(400).json({
                error: "Bad request",
                message: "region parameter is required"
            });
        }

        const regions = region.split(',').map(r => r.trim());

        // checking cache first
        const cacheKey = regions.sort().join(',');
        const cachedResult = cache.get(cacheKey);
        if (cachedResult) {
            console.log(`Cache hit for the region ${cacheKey}`);
            return res.json(cachedResult);
        }

        const allCountries = [];
        const successfulRegions = [];

        for (const region of regions) {
            try {
                const countries = await fetchCountriesWithRetry(region);
                allCountries.push(...countries);
                successfulRegions.push(region);
                
            } catch (error) {
                
                console.log(`Failed to fetch region ${region}`, error.message);
                return res.status(502).json({
                    error: "Bad Gateway",
                    message:  `Failed to fetch data for region ${region}`
                })

            }
        }

        const {filteredCountries, currencyGroups} = filterAndGroupCountries(allCountries);
        
        const topCountries = getTopCountriesByPopulation(filteredCountries, 3);

        const topCountriesDetails = [];

        for (const country of topCountries) {
            try {
                const details = await fetchCountryDetailsWithRetry(country.cca3);
                topCountriesDetails.push({
                    name: details.name.common,
                    population: details.population,
                    borders: details.borders || []
                })
            } catch (error) {
                console.error(`failedd to fetch details for ${country.cca3}`, error.message);
            }
        }

        const result = {
            regions: successfulRegions,
            totalCountriesConsidered: filteredCountries.length,
            currencyGroups,
            topCountriesDetails
        };

        cache.set(cacheKey, result, 300);

        res.json(result);


    } catch (error) {
        next(error);
    }

}