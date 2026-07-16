/*
=========================================
CAD-Library
Local Source Connector
=========================================
*/


export async function fetchModels(){


    return [


        {


            id:
            "test-model-001",



            name:
            "Generic Test Bearing",



            category:
            "bearing",



            manufacturer:
            "generic",



            source:
            "local",



            formats:
            [
                "STEP"
            ],



            tags:
            [
                "test",
                "bearing"
            ],



            description:
            "Local test CAD model.",



            url:
            "https://example.com",



            license:
            "unknown",



            standard:
            "DIN 625",



            material:
            "Chrome Steel",



            dimensions:
            {


                innerDiameter:
                "25mm",



                outerDiameter:
                "52mm",



                width:
                "15mm"



            },



            cad:
            {


                software:
                [

                    "SolidWorks",

                    "Fusion360"

                ],



                formats:
                [

                    "STEP",

                    "IGES"

                ]



            }



        }


    ];


}