/*
=========================================
CAD-Library
Database Loader
=========================================
*/


async function loadDatabase(){


    try{


        /*
        ============================
        MODELS
        ============================
        */


        const modelsResponse =
        await fetch(
            "./database/models.json"
        );


        const models =
        await modelsResponse.json();



        console.log(
            "CAD-Library database loaded",
            models
        );



        if(window.setModels){

            window.setModels(
                models
            );

        }



        if(window.state){

            window.state.models =
            models;

        }





        /*
        ============================
        ALIASES
        ============================
        */


        const aliasesResponse =
        await fetch(
            "./database/aliases.json"
        );


        const aliases =
        await aliasesResponse.json();



        console.log(
            "CAD aliases loaded",
            aliases
        );



        if(window.setAliases){

            window.setAliases(
                aliases
            );

        }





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



window.loadDatabase = loadDatabase;