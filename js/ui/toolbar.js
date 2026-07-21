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



const debouncedSearch = debounce(

    value=>{

        window.state.search = value;

        window.state.currentPage = 1;

        updateSearchResults();

    },

    250

);

input.addEventListener(

    "input",

    event=>{

        debouncedSearch(

            event.target.value

        );

    }

);




    clear.addEventListener(
        "click",
        ()=>{


            input.value = "";


            window.state.search = "";


            if(window.renderSuggestions){

                window.renderSuggestions([]);

            }


            updateSearchResults();


        }
    );



}



function updateSearchResults(){



    let results =
        searchModels(
            window.state.search
        );



    results =
        applyFilters(
            results
        );



    results =
        rankResults(
            results,
            window.state.search
        );



   const total = results.length;

results = paginate(results);

renderModels(results);

updateResultCount(total);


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



window.initializeToolbar =
    initializeToolbar;


window.updateSearchResults =
    updateSearchResults;


window.updateResultCount =
    updateResultCount;