/*
=========================================
CAD-Library
Viewer Manager
=========================================
*/

async function openModel(model){

    if(!model){

        return;

    }

    const format =

        model.formats[0]

        .toLowerCase();

    switch(format){

        case "stl":

            console.log(

                "Load STL"

            );

            break;

        case "step":

        case "stp":

            console.log(

                "Load STEP"

            );

            break;

        case "iges":

            console.log(

                "Load IGES"

            );

            break;

        default:

            console.warn(

                "Unsupported format:",

                format

            );

    }

}

window.openModel = openModel;