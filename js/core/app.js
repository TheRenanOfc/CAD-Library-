async function startApplication(){


    console.log(
        "Starting CAD-Library..."
    );


    await loadDatabase();



    renderModels(
        STATE.models
    );


    renderSidebar();


    initializeToolbar();


    updateResultCount(
        STATE.models.length
    );


    console.log(
        "Application ready."
    );


}



startApplication();