/*
=========================================
CAD-Library
Database Validator
=========================================
*/

export function validateDatabase(models){

    console.log("\nValidating database...\n");

    const ids = new Set();

    let errors = 0;

    models.forEach(model=>{

        if(!model.id){

            console.warn("Missing ID:",model);

            errors++;

        }

        else if(ids.has(model.id)){

            console.warn(

                "Duplicate ID:",

                model.id

            );

            errors++;

        }

        else{

            ids.add(model.id);

        }

        if(!model.name){

            console.warn(

                "Missing name:",

                model.id

            );

            errors++;

        }

        if(!model.category){

            console.warn(

                "Missing category:",

                model.id

            );

            errors++;

        }

        if(!model.manufacturer){

            console.warn(

                "Missing manufacturer:",

                model.id

            );

            errors++;

        }

        if(!model.url){

            console.warn(

                "Missing URL:",

                model.id

            );

            errors++;

        }

        if(

            !Array.isArray(model.formats)

        ){

            console.warn(

                "Invalid formats:",

                model.id

            );

            errors++;

        }

    });

    console.log(

        `Validation finished.

Errors: ${errors}

Models checked: ${models.length}`

    );

    return errors;

}