/*
=========================================
CAD-Library
Sidebar Filters
=========================================
*/


function createFilterButton(
    type,
    id,
    name
){


    const button =
        document.createElement("button");



    button.textContent = name;



    button.dataset.type = type;

    button.dataset.value = id;



    button.addEventListener(
        "click",
        ()=>{


            toggleFilter(
                type,
                id
            );


            updateSearchResults();


            updateActiveFilters();


        }
    );



    return button;


}




function toggleFilter(
    type,
    value
){


    if(
        STATE.filters[type] === value
    ){


        STATE.filters[type] = null;


    }

    else{


        STATE.filters[type] = value;


    }


}





function updateActiveFilters(){


    document

    .querySelectorAll(
        "#sidebar button"
    )

    .forEach(button=>{


        const active =

            STATE.filters[
                button.dataset.type
            ]
            ===
            button.dataset.value;



        button.classList.toggle(
            "active-filter",
            active
        );


    });


}





function renderSidebar(){


    const category =
        document.getElementById(
            "category-list"
        );


    STATE.categories.forEach(item=>{


        category.appendChild(

            createFilterButton(

                "category",

                item.id,

                item.name

            )

        );


    });




    const manufacturers =
        document.getElementById(
            "manufacturer-list"
        );



    STATE.manufacturers.forEach(item=>{


        manufacturers.appendChild(

            createFilterButton(

                "manufacturer",

                item.id,

                item.name

            )

        );


    });




    const sources =
        document.getElementById(
            "source-list"
        );



    STATE.sources.forEach(item=>{


        sources.appendChild(

            createFilterButton(

                "source",

                item.id,

                item.name

            )

        );


    });





    const formats =
        document.getElementById(
            "format-list"
        );



    STATE.formats.forEach(item=>{


        formats.appendChild(

            createFilterButton(

                "format",

                item.id,

                item.name

            )

        );


    });



}