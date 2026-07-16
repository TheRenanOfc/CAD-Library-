/*
=========================================
CAD-Library
Autocomplete
=========================================
*/

window.getSuggestions = function(query){

    if(!query || query.length < 2){
        return [];
    }

    const prefix = query.toLowerCase();

    const suggestions = new Set();

    (window.state.models || []).forEach(model=>{

        [
            model.name,
            model.category,
            model.manufacturer,
            ...(model.tags || [])
        ]
        .filter(Boolean)
        .forEach(value=>{

            value
                .toLowerCase()
                .split(/\s+/)
                .forEach(word=>{

                    if(word.startsWith(prefix)){

                        suggestions.add(word);

                    }

                });

        });

    });

    return [...suggestions]
        .sort()
        .slice(0,8);

};