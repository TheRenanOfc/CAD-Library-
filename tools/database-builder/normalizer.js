/*
=========================================
CAD-Library
Data Normalizer
=========================================
*/


function normalizeModel(raw){



    return {


        id:

        raw.id || crypto.randomUUID(),



        name:

        raw.name || "Unnamed CAD Model",



        category:

        raw.category || "unknown",



        manufacturer:

        raw.manufacturer || "unknown",



        source:

        raw.source || "unknown",



        formats:

        raw.formats || [],



        tags:

        raw.tags || [],



        description:

        raw.description || "",



        url:

        raw.url || "",



        license:

        raw.license || "unknown",



        updated:

        new Date()
        .toISOString()
        .split("T")[0]


    };


}

export {
    normalizeModel
};