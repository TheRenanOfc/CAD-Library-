/*
=========================================
CAD-Library
Search Index Builder
=========================================
*/


import fs from "fs-extra";


const models =
    await fs.readJson(
        "./database/models.json"
    );



const index = {};



models.forEach(model=>{


    const fields = [

        model.name,

        model.category,

        model.manufacturer,

        ...(model.tags || []),

        model.description

    ];



    fields

    .filter(Boolean)

    .forEach(text=>{


        const words =
            text
            .toLowerCase()
            .split(/\s+/);



        words.forEach(word=>{


            if(!index[word]){

                index[word]=[];

            }



            if(
                !index[word]
                .includes(model.id)
            ){

                index[word]
                .push(model.id);

            }


        });


    });


});



await fs.writeJson(

    "./database/search-index.json",

    index,

    {
        spaces:4
    }

);


console.log(
    "Search index generated:",
    Object.keys(index).length,
    "terms"
);