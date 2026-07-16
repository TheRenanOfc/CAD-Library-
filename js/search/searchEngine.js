/*
=========================================
CAD-Library
Search Engine
Index + Fuzzy
=========================================
*/


function searchModels(query){


    const models =
        window.state.models || [];


    const index =
        window.state.searchIndex || {};



    if(!query || query.trim()===""){


        return models;


    }



let terms;


if(window.expandCADTerms){


    terms =
        window.expandCADTerms(
            query
        );


}
else{


    terms =

        query

        .toLowerCase()

        .split(/\s+/)

        .filter(Boolean);


}



    let resultIds =
        new Set();




    function searchTerms(searchTerms){



        searchTerms.forEach(term=>{


            Object.keys(index)

            .filter(word=>

                word.includes(term)

            )

            .forEach(word=>{


                index[word]

                .forEach(id=>{


                    resultIds.add(id);


                });


            });


        });


    }




    /*
    ============================
    BUSCA NORMAL
    ============================
    */


    searchTerms(terms);





    /*
    ============================
    FUZZY FALLBACK
    ============================
    */


    if(
        resultIds.size===0 &&
        window.findSimilarTerms
    ){



        const correctedTerms=[];



        terms.forEach(term=>{


            const similar =

                window.findSimilarTerms(
                    term
                );



            if(
                similar.length
            ){

                correctedTerms.push(

                    similar[0].word

                );


            }


        });



        if(
            correctedTerms.length
        ){


            searchTerms(
                correctedTerms
            );


        }


    }




    return models.filter(model=>

        resultIds.has(
            model.id
        )

    );


}



window.searchModels =
    searchModels;