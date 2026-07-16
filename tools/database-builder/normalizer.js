/*
=========================================
CAD-Library
Model Normalizer
=========================================
*/


export function normalizeModel(model){



    return {


        id:
        model.id || null,



        name:
        model.name || "Unknown",



        category:
        model.category || "unknown",



        manufacturer:
        model.manufacturer || "unknown",



        source:
        model.source || "unknown",



        formats:
        model.formats || [],



        tags:
        model.tags || [],



        description:
        model.description || "",



        url:
        model.url || "",



        license:
        model.license || "unknown",



        standard:
        model.standard || null,



        material:
        model.material || null,



        dimensions:
        model.dimensions || {},



        cad:
        model.cad || {


            software:
            [],


            formats:
            []


        },



        updated:
        new Date()
        .toISOString()
        .split("T")[0]


    };


}