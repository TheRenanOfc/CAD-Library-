/*
=========================================
CAD-Library
Application Bootstrap
=========================================
*/

async function startApplication(){

    console.log(
        "Starting CAD-Library..."
    );

    await loadDatabase();

    extractMetadata();

    renderModels(
        window.state.models
    );

    if(window.renderSidebar){

        renderSidebar();

    }

    if(window.initializeToolbar){

        initializeToolbar();
        initializePagination();
        initializeViewer();
    }

    if(window.updateResultCount){

        updateResultCount(
            window.state.models.length
        );

    }

    console.log(
        "Application ready."
    );

}

startApplication();