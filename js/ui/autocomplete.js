/*
=========================================
CAD-Library
Autocomplete UI
=========================================
*/

window.renderSuggestions = function(items){

    const list =
        document.getElementById(
            "autocomplete-list"
        );

    if(!list){
        return;
    }

    list.innerHTML="";

    if(items.length===0){

        list.style.display="none";

        return;

    }

    items.forEach(item=>{

        const div =
            document.createElement("div");

        div.className=
            "autocomplete-item";

        div.textContent=item;

        div.onclick=()=>{

            const input=
                document.getElementById(
                    "search-input"
                );

            input.value=item;

            window.state.search=item;

            list.style.display="none";

            updateSearchResults();

        };

        list.appendChild(div);

    });

    list.style.display="block";

};