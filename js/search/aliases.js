/*
=========================================
CAD-Library
CAD Alias System
=========================================
*/


let aliases = {};





function setAliases(data){

    aliases = data || {};

}





function expandQuery(query){


    const text =
    query
    .toLowerCase();



    let expanded = [
        text
    ];



    Object.keys(aliases)

    .forEach(key=>{


        const terms =
        aliases[key];



        if(
            terms.includes(text)
            ||
            key === text
        ){


            expanded.push(
                key
            );


            expanded.push(
                ...terms
            );


        }


    });



    return expanded;


}






window.setAliases = setAliases;

window.expandQuery = expandQuery;