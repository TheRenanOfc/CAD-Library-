/*
=========================================
CAD-Library
Model Viewer
=========================================
*/

panel.innerHTML = `

<div id="cad-viewer">

    <div class="viewer-placeholder">

        CAD Preview coming soon

    </div>

</div>

<h2>${model.name}</h2>

...
`;

function openModel(model){

    const panel =
        document.getElementById("model-view");

    if(!panel) return;

    panel.innerHTML = `

        <h2>${model.name}</h2>

        <p>${model.description}</p>

        <hr>

        <p><strong>Category:</strong> ${model.category}</p>

        <p><strong>Manufacturer:</strong> ${model.manufacturer}</p>

        <p><strong>Material:</strong> ${model.material || "-"}</p>

        <p><strong>Standard:</strong> ${model.standard || "-"}</p>

        <p>
            <strong>Dimensions:</strong><br>

            ID: ${model.dimensions?.innerDiameter || "-"}<br>

            OD: ${model.dimensions?.outerDiameter || "-"}<br>

            Width: ${model.dimensions?.width || "-"}
        </p>

        <p>

            <strong>CAD Software:</strong>

            ${(model.cad?.software || []).join(", ")}

        </p>

        <p>

            <strong>Formats:</strong>

            ${(model.cad?.formats || []).join(", ")}

        </p>

        <p>

            <a href="${model.url}" target="_blank">

                Open Original Source

            </a>

        </p>

    `;

}

window.openModel = openModel;