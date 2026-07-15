/*
=========================================
CAD-Library
Duplicate Detector
=========================================
*/


function normalizeName(name){


    return name

        .toLowerCase()

        .replace(
            /[^a-z0-9]/g,
            ""
        );


}




function generateFingerprint(model){


    return [

        model.manufacturer,

        normalizeName(
            model.name
        ),

        model.category

    ]

    .join("-");


}





function removeDuplicates(models){


    const database = [];

    const fingerprints =
        new Set();



    models.forEach(model=>{


        const fingerprint =
            generateFingerprint(
                model
            );



        if(
            !fingerprints.has(
                fingerprint
            )
        ){


            fingerprints.add(
                fingerprint
            );


            database.push(
                model
            );


        }

        else{


            console.log(
                "Duplicate removed:",
                model.name
            );


        }


    });



    return database;


}




export {

    removeDuplicates

};