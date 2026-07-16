/*
=========================================
CAD-Library
Comparison
=========================================
*/

window.state.compare = [];

function toggleCompare(model){

    const list = window.state.compare;

    const index = list.findIndex(

        item => item.id === model.id

    );

    if(index >= 0){

        list.splice(index,1);

    }

    else{

        if(list.length >= 2){

            alert("Only two models can be compared.");

            return;

        }

        list.push(model);

    }

    renderComparison();

}

function renderComparison(){

    const panel =

        document.getElementById(

            "comparison"

        );

    if(!panel) return;

    if(window.state.compare.length === 0){

        panel.innerHTML =

            "<p>No models selected.</p>";

        return;

    }

    panel.innerHTML =

        window.state.compare

        .map(model=>`

            <div class="compare-card">

                <h3>${model.name}</h3>

                <p><b>Manufacturer:</b> ${model.manufacturer}</p>

                <p><b>Material:</b> ${model.material || "-"}</p>

                <p><b>Standard:</b> ${model.standard || "-"}</p>

                <p>

                    <b>Formats:</b>

                    ${(model.formats || []).join(", ")}

                </p>

            </div>

        `)

        .join("");

}

window.toggleCompare = toggleCompare;