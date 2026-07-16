/*
=========================================
CAD-Library
Database Loader
=========================================
*/


async function loadDatabase(){


    try{


        const modelsResponse =
            await fetch(
                "./database/models.json"
            );


        const models =
            await modelsResponse.json();




        const indexResponse =
            await fetch(
                "./database/search-index.json"
            );


        const searchIndex =
            await indexResponse.json();




        console.log(
            "CAD-Library database loaded",
            models
        );


        console.log(
            "Search index loaded",
            searchIndex
        );



        window.state.models =
            models;



        window.state.searchIndex =
            searchIndex;



        return models;


    }


    catch(error){


        console.error(
            "Database error:",
            error
        );


        return [];


    }


}



window.loadDatabase =
    loadDatabase;