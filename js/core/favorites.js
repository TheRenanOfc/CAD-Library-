/*
=========================================
CAD-Library
Favorites
=========================================
*/

const FAVORITES_KEY = "cad-library-favorites";

function getFavorites(){

    return JSON.parse(

        localStorage.getItem(FAVORITES_KEY)

        || "[]"

    );

}

function isFavorite(id){

    return getFavorites().includes(id);

}

function toggleFavorite(id){

    let favorites = getFavorites();

    if(favorites.includes(id)){

        favorites = favorites.filter(

            item => item !== id

        );

    }else{

        favorites.push(id);

    }

    localStorage.setItem(

        FAVORITES_KEY,

        JSON.stringify(favorites)

    );

}

window.getFavorites = getFavorites;
window.isFavorite = isFavorite;
window.toggleFavorite = toggleFavorite;