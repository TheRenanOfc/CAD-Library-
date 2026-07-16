/*
=========================================
CAD-Library
Database Builder
=========================================
*/

import {
    validateDatabase
}
from "./validator.js";

import {
    fetchModels as fetchCSV
}
from "./sources/csvImporter.js";

import fs from "fs-extra";

import {
    fetchModels as fetchDemo
}
from "./sources/demoGenerator.js";

import {
    normalizeModel
}
from "./normalizer.js";


import {
    removeDuplicates
}
from "./deduplicator.js";


import {
    sortBySourcePriority
}
from "./sourcePriority.js";


import {
    fetchModels as fetchLocal
}
from "./sources/local.js";


import {
    fetchModels as fetchGrabCAD
}
from "./sources/grabcad.js";


import {
    fetchModels as fetchTraceParts
}
from "./sources/traceparts.js";





const database = [];





function addModels(models){


    models.forEach(model=>{


        database.push(

            normalizeModel(model)

        );


    });


}






async function saveDatabase(models){


    const path =
    "./database/models.json";



    await fs.writeJson(

        path,

        models,

        {
            spaces:4
        }

    );



    console.log(
        "Database saved:",
        path
    );


}







async function buildDatabase(){


    console.log(
        "Building CAD database..."
    );



    /*
    ===============================
    LOCAL SOURCE
    ===============================
    */


    const localModels =
    await fetchLocal();



    console.log(
        "LOCAL MODELS:",
        localModels
    );



    addModels(
        localModels
    );




    /*
    ===============================
    EXTERNAL SOURCES
    ===============================
    */


    addModels(

        await fetchGrabCAD()

    );



    addModels(

        await fetchTraceParts()

    );

    addModels(
    await fetchDemo()
);

    addModels(
    await fetchCSV()
);


    /*
    ===============================
    DATA CLEANING
    ===============================
    */


    const cleanDatabase =

    removeDuplicates(

        database

    );






    /*
    ===============================
    PRIORITY SORT
    ===============================
    */


    const orderedDatabase =

    sortBySourcePriority(

        cleanDatabase

    );


    validateDatabase(
    orderedDatabase
);




    /*
    ===============================
    SAVE
    ===============================
    */


    await saveDatabase(

        orderedDatabase

    );





    console.log(

        "Models:",

        orderedDatabase.length

    );



}







buildDatabase();