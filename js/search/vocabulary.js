/*
=========================================
CAD-Library
CAD Vocabulary
=========================================
*/


const CAD_VOCABULARY = {


    bearing:[

        "bearing",

        "rolamento",

        "mancal"

    ],



    bolt:[

        "bolt",

        "parafuso",

        "fixador"

    ],



    screw:[

        "screw",

        "parafuso"

    ],



    nut:[

        "nut",

        "porca"

    ],



    washer:[

        "washer",

        "arruela"

    ],



    gear:[

        "gear",

        "engrenagem"

    ],



    shaft:[

        "shaft",

        "eixo"

    ]



};





function expandCADTerms(query){


    const words =

        query

        .toLowerCase()

        .split(/\s+/);



    const expanded =
        new Set(words);



    words.forEach(word=>{


        Object.values(
            CAD_VOCABULARY
        )

        .forEach(group=>{


            if(
                group.includes(word)
            ){


                group.forEach(term=>{


                    expanded.add(term);


                });


            }


        });


    });



    return [

        ...expanded

    ];



}





window.expandCADTerms =
    expandCADTerms;