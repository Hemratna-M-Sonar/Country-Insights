export const filterAndGroupCountries = (countries) => {
    
    // filtering countries based on population
    const filteredCountries = countries.filter((country) => {
        return country.population && country.population >= 5000000
    });

    // grouping countries on the basis of currency
    const currencyGroups = {};
    filteredCountries.forEach(country => {
        if (country.currencies){
            Object.keys(country.currencies).forEach(currencyCode => {
                if(!currencyGroups[currencyCode]) {
                    currencyGroups[currencyCode] = [];
                }
                
                const name = country.name.common;
                if (!currencyGroups[currencyCode].includes(name)){
                    currencyGroups[currencyCode].push(name);
                }
            })
        }
    });

    return {filteredCountries, currencyGroups};
}

export const getTopCountriesByPopulation = (countries, limit=3) => {
    return countries.sort((a, b) => b.population - a.population).slice(0, limit);
}