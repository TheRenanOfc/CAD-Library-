/*
=========================================
CAD-Library
Filters
=========================================
*/


function applyFilters(models){


    return models.filter(model=>{


        const filter =
            STATE.filters;



        if(
            filter.category &&
            model.category !== filter.category
        ){

            return false;

        }



        if(
            filter.manufacturer &&
            model.manufacturer !== filter.manufacturer
        ){

            return false;

        }



        if(
            filter.source &&
            model.source !== filter.source
        ){

            return false;

        }



        if(
            filter.format &&
            !model.formats.includes(
                filter.format
            )
        ){

            return false;

        }



        return true;


    });



}