/*
=========================================
CAD-Library
Sidebar Filters
=========================================
*/

function createFilterButton(type, id, name){

    const button =
        document.createElement("button");

    button.textContent = name;

    button.dataset.type = type;
    button.dataset.value = id;

    button.addEventListener("click", ()=>{

        toggleFilter(type, id);

        updateSearchResults();

        updateActiveFilters();

    });

    return button;

}



function toggleFilter(type, value){

    if(window.state.filters[type] === value){

        window.state.filters[type] = null;

    }else{

        window.state.filters[type] = value;

    }

}



function updateActiveFilters(){

    document
        .querySelectorAll("#sidebar button")
        .forEach(button=>{

            const active =
                window.state.filters[
                    button.dataset.type
                ] === button.dataset.value;

            button.classList.toggle(
                "active-filter",
                active
            );

        });

}



function renderFilterGroup(containerId, items, type){

    const container =
        document.getElementById(containerId);

    if(!container || !items){
        return;
    }

    container.innerHTML = "";

    items.forEach(item=>{

        container.appendChild(

            createFilterButton(
                type,
                item.id,
                item.name
            )

        );

    });

}



function renderSidebar(){

    renderFilterGroup(
        "category-list",
        window.state.categories,
        "category"
    );

    renderFilterGroup(
        "manufacturer-list",
        window.state.manufacturers,
        "manufacturer"
    );

    renderFilterGroup(
        "source-list",
        window.state.sources,
        "source"
    );

    renderFilterGroup(
        "format-list",
        window.state.formats,
        "format"
    );

const materials =
document.getElementById(
    "material-list"
);


window.state.materials.forEach(item=>{


    materials.appendChild(

        createFilterButton(

            "material",

            item.id,

            item.name

        )

    );


});





const standards =
document.getElementById(
    "standard-list"
);


window.state.standards.forEach(item=>{


    standards.appendChild(

        createFilterButton(

            "standard",

            item.id,

            item.name

        )

    );


});





const softwares =
document.getElementById(
    "software-list"
);


window.state.software.forEach(item=>{


    softwares.appendChild(

        createFilterButton(

            "software",

            item.id,

            item.name

        )

    );


});
}



window.renderSidebar =
    renderSidebar;