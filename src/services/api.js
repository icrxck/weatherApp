const BASE_URL = "https://pokeapi.co/api/v2/pokemon";

export const GetPokemonInfo = async(query) => {
    const response = await fetch(`${BASE_URL}/${query}`)

    if(!response.ok) {
        console.log("error fetching single pokemon data")
        return null
    }

    const data = await response.json()

    return data
}

export const GetPokemon = async (query) => {
    const response = await fetch(`${BASE_URL}/${query}`)

    if(!response.ok) {
        console.log("error fetching")
        return []
    }

    const data = await response.json();

    3

    return data.results;
}

export const GetPokemonCount = async (limit) => {
    const response = await fetch(`${BASE_URL}?limit=${limit}`);

    if(!response.ok) {
        console.log("error fetching")
        return []
    }

    const data = await response.json();

    return data.results;
}

const GetPokemonDetails = async (url) => {
    const response = await fetch(url);

    if(!response.ok) {
        console.log("error fetching")
        return []
    }

    return response.json();
}

export const GetFullPokemonData = async (count) => {
    const list = await GetPokemonCount(count);

    const detailPromises = list.map(async(pokemon) => {
        const details = await GetPokemonDetails(pokemon.url)
        return {
            ...pokemon,
            ...details
        }
    })

    return Promise.all(detailPromises)
}