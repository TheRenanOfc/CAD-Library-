import fs from "fs";

export async function fetchModels(){

    const path =
        "./tools/database-builder/import/catalog.csv";

    if(!fs.existsSync(path)){

        console.log("CSV not found.");

        return [];

    }

    const rows =
        fs.readFileSync(path,"utf8")
          .trim()
          .split("\n");

    const header =
        rows.shift().split(",");

    return rows.map(row=>{

        const values =
            row.split(",");

        const model = {};

        header.forEach((key,index)=>{

            model[key] = values[index];

        });

        model.source = "csv";

        model.formats = ["STEP"];

        model.tags = [
            model.category,
            model.manufacturer.toLowerCase()
        ];

        model.description =
            `${model.name} imported from CSV.`;

        model.dimensions = {};

        model.cad = {

            software:[
                "SolidWorks"
            ],

            formats:[
                "STEP"
            ]

        };

        return model;

    });

}