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

    if(!container){
        return;
    }

    container.innerHTML = "";

    if(!models || models.length===0){

        container.innerHTML = `

            <div class="no-results">

                <h3>No models found</h3>

                <p>
                    Try another keyword or remove some filters.
                </p>

            </div>

        `;

        return;

    }

    models.forEach(model=>{

        container.appendChild(
            createModelCard(model)
        );

    });

}

window.renderModels =
    renderModels;