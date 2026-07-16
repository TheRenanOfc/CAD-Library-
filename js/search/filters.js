/*
=========================================
CAD-Library
Filters
=========================================
*/

function applyFilters(models){

    const filters =
        window.state.filters;

    return models.filter(model=>{

        if(
            filters.category &&
            model.category !== filters.category
        ){
            return false;
        }

        if(
            filters.manufacturer &&
            model.manufacturer !== filters.manufacturer
        ){
            return false;
        }

        if(
            filters.source &&
            model.source !== filters.source
        ){
            return false;
        }

        if(
            filters.format &&
            !(model.formats || []).includes(
                filters.format
            )
        ){
            return false;
        }

        return true;

    });

    if(
    filter.material &&
    model.material !== filter.material
){

    return false;

}



if(
    filter.standard &&
    model.standard !== filter.standard
){

    return false;

}



if(
    filter.software &&
    !model.cad.software.includes(
        filter.software
    )
){

    return false;

}
}

window.applyFilters =
    applyFilters;