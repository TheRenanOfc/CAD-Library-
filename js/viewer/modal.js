function openViewer(model){

    document
        .getElementById("viewer-modal")
        .classList
        .add("active");

    document
        .getElementById("viewer-title")
        .textContent = model.name;

    initializeViewer();

}

function closeViewer(){

    document
        .getElementById("viewer-modal")
        .classList
        .remove("active");

}

document
    .getElementById("viewer-close")
    .addEventListener(
        "click",
        closeViewer
    );

window.openViewer = openViewer;