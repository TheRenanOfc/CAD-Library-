/*
=========================================
CAD-Library
Smart Ranking Engine
=========================================
*/


function calculateScore(
    model,
    query
){


    let score = 0;


    if(!query)
        return score;



const queries =
window.expandQuery
?
window.expandQuery(query)
:
[
query.toLowerCase()
];



    const name =
        (model.name || "")
        .toLowerCase();



    const category =
        (model.category || "")
        .toLowerCase();



    const manufacturer =
        (model.manufacturer || "")
        .toLowerCase();



    const description =
        (model.description || "")
        .toLowerCase();



    const tags =
        (model.tags || [])
        .join(" ")
        .toLowerCase();




    /*
    =========================
    Nome
    =========================
    */


    if(
        name.includes(search)
    ){

        score += 50;

    }




    /*
    =========================
    Tags
    =========================
    */


    if(
        tags.includes(search)
    ){

        score += 30;

    }




    /*
    =========================
    Fabricante
    =========================
    */


    if(
        manufacturer.includes(search)
    ){

        score += 25;

    }




    /*
    =========================
    Categoria
    =========================
    */


    if(
        category.includes(search)
    ){

        score += 15;

    }




    /*
    =========================
    Descrição
    =========================
    */


    if(
        description.includes(search)
    ){

        score += 10;

    }



    return score;


}






function rankResults(
    models,
    query
){


    return models

    .map(model=>{


        return {


            ...model,


            score:

            calculateScore(
                model,
                query
            )


        };


    })


    .sort(

        (a,b)=>

        b.score -

        a.score

    );


}

window.rankResults = rankResults;