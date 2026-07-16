/*
=========================================
CAD-Library
Pagination
=========================================
*/

function paginate(models){

    const start =

        (window.state.currentPage-1)

        *

        window.state.pageSize;

    const end =

        start +

        window.state.pageSize;

    return models.slice(start,end);

}

function initializePagination(){

    document

    .getElementById("prev-page")

    .addEventListener(

        "click",

        ()=>{

            if(window.state.currentPage>1){

                window.state.currentPage--;

                updateSearchResults();

                updatePage();

            }

        }

    );



    document

    .getElementById("next-page")

    .addEventListener(

        "click",

        ()=>{

            window.state.currentPage++;

            updateSearchResults();

            updatePage();

        }

    );

}

function updatePage(){

    document

    .getElementById("page-number")

    .textContent =

        window.state.currentPage;

}

window.initializePagination =
    initializePagination;

window.paginate = paginate;