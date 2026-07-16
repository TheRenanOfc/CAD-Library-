/*
=========================================
CAD-Library
Demo Database Generator
=========================================
*/

const manufacturers = [
    "SKF",
    "FAG",
    "NSK",
    "Timken",
    "INA",
    "NTN"
];

const categories = [
    "bearing",
    "gear",
    "shaft",
    "bolt",
    "nut",
    "washer"
];

const materials = [
    "Chrome Steel",
    "Stainless Steel",
    "Carbon Steel",
    "Brass",
    "Aluminum"
];

const standards = [
    "DIN 625",
    "ISO 15",
    "DIN 931",
    "ISO 4014"
];

const softwares = [
    "SolidWorks",
    "Fusion360",
    "Inventor",
    "CATIA"
];

const formats = [
    "STEP",
    "IGES",
    "STL"
];

export async function fetchModels(){

    const models = [];

    for(let i = 1; i <= 500; i++){

        const category =
            categories[
                i % categories.length
            ];

        const manufacturer =
            manufacturers[
                i % manufacturers.length
            ];

        models.push({

            id:`demo-${i}`,

            name:`${manufacturer} ${category.toUpperCase()} ${1000+i}`,

            category,

            manufacturer,

            source:"demo",

            formats:[
                formats[i % formats.length]
            ],

            tags:[
                category,
                manufacturer.toLowerCase()
            ],

            description:
                `Demo ${category} generated automatically.`,

            url:"#",

            license:"demo",

            standard:
                standards[
                    i % standards.length
                ],

            material:
                materials[
                    i % materials.length
                ],

            dimensions:{

                innerDiameter:`${10+i} mm`,

                outerDiameter:`${20+i} mm`,

                width:`${5+(i%20)} mm`

            },

            cad:{

                software:[
                    softwares[
                        i % softwares.length
                    ]
                ],

                formats:[
                    formats[
                        i % formats.length
                    ]
                ]

            }

        });

    }

    return models;

}