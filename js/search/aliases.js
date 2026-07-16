/*
=========================================
CAD-Library
Aliases Manager
=========================================
*/

let aliases = {};

window.setAliases = function(data){
    aliases = data || {};
};

window.expandQuery = function(query){

    const words = query
        .toLowerCase()
        .split(/\s+/);

    const expanded = new Set(words);

    words.forEach(word=>{

        Object.values(aliases).forEach(group=>{

            if(group.includes(word)){

                group.forEach(alias=>expanded.add(alias));

            }

        });

    });

    return [...expanded];

};