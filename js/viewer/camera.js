/*
=========================================
CAD-Library
Viewer Camera
=========================================
*/

let viewerCamera = null;

function createCamera(width,height){

    viewerCamera =

        new THREE.PerspectiveCamera(

            60,

            width/height,

            0.1,

            5000

        );

    viewerCamera.position.set(

        5,
        5,
        5

    );

    return viewerCamera;

}

window.createCamera =
    createCamera;

window.getCamera =
    ()=>viewerCamera;

    window.addEventListener(

    "resize",

    ()=>{

        if(!viewerCamera){

            return;

        }

        const container =

            document.getElementById(

                "model-view"

            );

        viewerCamera.aspect =

            container.clientWidth /

            container.clientHeight;

        viewerCamera.updateProjectionMatrix();

    }

);