/*
=========================================
CAD-Library
Model Cards
=========================================
*/


function createModelCard(model){


    const card = document.createElement("article");


    card.className = "cad-card";



    /*
    ==============================
    FAVORITE BUTTON
    ==============================
    */


    const favoriteButton = document.createElement("button");


    favoriteButton.className =
        "favorite-button";


    favoriteButton.textContent =

        isFavorite(model.id)

        ? "★"

        : "☆";



    favoriteButton.addEventListener(

        "click",

        event=>{


            event.stopPropagation();


            toggleFavorite(
                model.id
            );


            favoriteButton.textContent =

                isFavorite(model.id)

                ? "★"

                : "☆";


        }

    );



    card.appendChild(
        favoriteButton
    );

    const compareButton =

    document.createElement("button");

compareButton.textContent = "Compare";

compareButton.className =

    "compare-button";

compareButton.addEventListener(

    "click",

    event=>{

        event.stopPropagation();

        toggleCompare(model);

    }

);

card.appendChild(compareButton);

    /*
    ==============================
    CARD CONTENT
    ==============================
    */


    card.innerHTML += `


        <h3>

            ${model.name}

        </h3>



        <p>

            ${model.description}

        </p>



        <div class="card-info">


            <span>${model.category}</span>

            <span>${model.manufacturer}</span>

            <span>${model.source}</span>


        </div>



        <div class="card-formats">


            ${

                model.formats

                .map(

                    format=>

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



    /*
    ==============================
    OPEN DETAILS
    ==============================
    */


    card.addEventListener(

        "click",

        ()=>{


            if(window.openModel){

                openModel(model);

            }


        }

    );



    return card;


}