/*
=========================================
CAD-Library
Viewer Scene
=========================================
*/

let viewerScene = null;

function createScene(){

    viewerScene = new THREE.Scene();

    viewerScene.background =

        new THREE.Color(0xf4f4f4);

    return viewerScene;

}

window.createScene =
    createScene;

window.getScene =
    ()=>viewerScene;