import { useContext, createContext, useState } from "react";

const FavPokemonContext = createContext()

export const useFavPokemonContext = () => useContext(FavPokemonContext)

export const FavPokemonProvider = ({children}) => {

    const [Favorites, SetFavorites] = useState([])
    
    const AddToFavorites = (pokemon) =>{
        SetFavorites(prev => [...prev, pokemon])
    }

    const RemoveFromFavorites = (pokemonId) => {
        SetFavorites(prev => prev.filter(pokemon => pokemon.id !== pokemonId))
    }

    const IsFavorite = (pokemonId) => {
        return Favorites.some(pokemon => pokemon.id === pokemonId)
    }

    const value = {
        Favorites,
        AddToFavorites,
        RemoveFromFavorites,
        IsFavorite
    }

    return (
        <FavPokemonContext.Provider value={value}>
            {children}
        </FavPokemonContext.Provider>
    )
}