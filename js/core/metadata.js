/*
=========================================
CAD-Library
Metadata Extractor
=========================================
*/


function extractMetadata(){


    const models =
        window.state.models || [];



    const materials =
        new Set();



    const standards =
        new Set();



    const software =
        new Set();




    models.forEach(model=>{


        if(model.material){

            materials.add(
                model.material
            );

        }



        if(model.standard){

            standards.add(
                model.standard
            );

        }



        if(
            model.cad &&
            model.cad.software
        ){


            model.cad.software.forEach(item=>{

                software.add(item);

            });


        }



    });





    window.state.materials =

        [...materials]

        .map(item=>({

            id:item,

            name:item

        }));




    window.state.standards =

        [...standards]

        .map(item=>({

            id:item,

            name:item

        }));





    window.state.software =

        [...software]

        .map(item=>({

            id:item,

            name:item

        }));




    console.log(
        "Technical metadata loaded",
        {
            materials:
            window.state.materials,

            standards:
            window.state.standards,

            software:
            window.state.software
        }
    );


}



window.extractMetadata =
    extractMetadata;