/*
=========================================
CAD-Library
Search Index Generator
=========================================
*/

export function buildSearchIndex(models){

    return models.map(model=>{

        const tokens = new Set();

        [
            model.name,
            model.category,
            model.manufacturer,
            model.description,
            ...(model.tags || []),
            ...(model.formats || [])
        ]

        .filter(Boolean)

        .forEach(value=>{

            value
            .toLowerCase()
            .split(/\s+/)
            .forEach(token=>{

                tokens.add(token);

            });

        });

        return {

            id: model.id,

            tokens: [...tokens]

        };

    });

}