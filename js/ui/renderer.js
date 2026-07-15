/*
=========================================
CAD-Library
Renderer
=========================================
*/


function renderModels(models){


    const container =
        document.getElementById(
            "results"
        );



    container.innerHTML = "";



    if(models.length === 0){


        container.innerHTML = `

        <p>
            No models found.
        </p>

        `;


        return;

    }



    models.forEach(model=>{


        container.appendChild(
            createModelCard(model)
        );


    });



}