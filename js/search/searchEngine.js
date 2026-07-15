/*
=========================================
CAD-Library
Search Engine
=========================================
*/


let models = [];




function setModels(data){

    models = data || [];

}





function searchModels(query){


    if(!query || query.trim()===""){

        return models;

    }


    return rankResults(

        models,

        query

    );


}


window.searchModels = searchModels;
window.setModels = setModels;