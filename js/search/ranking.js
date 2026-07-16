/*
=========================================
CAD-Library
Ranking Engine v2
=========================================
*/


function rankResults(
    models,
    query
){


    if(
        !query ||
        query.trim()===""
    ){

        return models;

    }



    const terms =

        query

        .toLowerCase()

        .split(/\s+/)

        .filter(Boolean);




    return models

    .map(model=>{


        let score = 0;



        const name =
            model.name
            ?.toLowerCase()
            || "";



        const category =
            model.category
            ?.toLowerCase()
            || "";



        const manufacturer =
            model.manufacturer
            ?.toLowerCase()
            || "";



        const tags =
            (model.tags || [])
            .join(" ")
            .toLowerCase();



        const description =
            model.description
            ?.toLowerCase()
            || "";




        terms.forEach(term=>{


            if(name.includes(term)){

                score += 100;

            }



            if(category.includes(term)){

                score += 40;

            }



            if(manufacturer.includes(term)){

                score += 30;

            }



            if(tags.includes(term)){

                score += 20;

            }



            if(description.includes(term)){

                score += 10;

            }



        });




        return {

            model,

            score

        };


    })

    .sort(

        (a,b)=>

            b.score-a.score

    )

    .map(item=>

        item.model

    );


}



window.rankResults =
    rankResults;