/*
=========================================
CAD-Library
Model Cards
=========================================
*/


function createModelCard(model){


    const card = document.createElement("article");


    card.className = "cad-card";



    card.innerHTML = `


        <h3>
            ${model.name}
        </h3>


        <p>
            ${model.description}
        </p>



        <div class="card-info">


            <span>
                ${model.category}
            </span>


            <span>
                ${model.manufacturer}
            </span>


            <span>
                ${model.source}
            </span>


        </div>



        <div class="card-formats">


            ${

            model.formats
            .map(format =>
                `<span>${format}</span>`
            )
            .join("")

            }


        </div>



        <a

        href="${model.url}"

        target="_blank"

        class="card-button"

        >

            Open Source

        </a>


    `;



    return card;


}