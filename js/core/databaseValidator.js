/*
=========================================
CAD-Library
Database Validator
=========================================
*/


function validateModel(model){


    const required = [

        "id",

        "name",

        "category",

        "source",

        "url"

    ];



    return required.every(
        field =>
            model[field]
    );


}




function validateDatabase(models){


    const invalid = models.filter(
        model =>
            !validateModel(model)
    );



    if(invalid.length > 0){


        console.error(
            "Invalid models:",
            invalid
        );


        return false;


    }



    return true;


}