/*
=========================================
CAD-Library
Highlight Engine
=========================================
*/

window.highlightText = function(text, query){

    if(!query || !text){
        return text;
    }

    let result = text;

    query
        .split(/\s+/)
        .filter(Boolean)
        .forEach(term=>{

            const regex =
                new RegExp(
                    `(${term})`,
                    "gi"
                );

            result =
                result.replace(
                    regex,
                    "<mark>$1</mark>"
                );

        });

    return result;

};