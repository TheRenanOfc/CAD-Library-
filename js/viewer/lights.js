/*
=========================================
CAD-Library
Viewer Lights
=========================================
*/

function createLights(scene){

    const ambient =

        new THREE.AmbientLight(

            0xffffff,

            0.8

        );

    scene.add(ambient);

    const directional =

        new THREE.DirectionalLight(

            0xffffff,

            2

        );

    directional.position.set(

        10,
        10,
        10

    );

    scene.add(directional);

}

window.createLights =
    createLights;