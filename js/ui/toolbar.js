/*
=========================================
CAD-Library
Toolbar Controller
=========================================
*/


function initializeToolbar(){


    const input =
        document.getElementById(
            "search-input"
        );


    const clear =
        document.getElementById(
            "clear-search"
        );



    input.addEventListener(
        "input",
        event=>{


            STATE.search =
                event.target.value;



            updateSearchResults();


        }
    );





    clear.addEventListener(
        "click",
        ()=>{


            input.value = "";


            STATE.search = "";


            updateSearchResults();


        }
    );


}




function updateSearchResults(){



    let results =
        searchModels(
            STATE.search
        );



    results =
        applyFilters(
            results
        );



    results =
        rankResults(
            results,
            STATE.search
        );



    renderModels(
        results
    );



    updateResultCount(
        results.length
    );


}

function updateResultCount(total){


    const counter =
        document.getElementById(
            "result-count"
        );


    if(counter){


        counter.textContent =
            `${total} models`;


    }


}