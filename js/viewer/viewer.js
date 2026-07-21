/*
=========================================
CAD-Library
Viewer
=========================================
*/

let renderer;
let controls;

function initializeViewer(){

    const container =

        document.getElementById(

            "model-view"

        );

    if(!container){

        return;

    }

    container.innerHTML = "";

    const width =

        container.clientWidth;

    const height =

        container.clientHeight;

    const scene =

        createScene();

    const camera =

        createCamera(

            width,

            height

        );

    createLights(scene);

    renderer =

        new THREE.WebGLRenderer({

            antialias:true

        });

    renderer.setSize(

        width,

        height

    );

renderer.setPixelRatio(

    window.devicePixelRatio

);

    container.appendChild(

        renderer.domElement

    );

    controls =

        new THREE.OrbitControls(

            camera,

            renderer.domElement

        );

    controls.enableDamping = true;

    animate();

}

function animate(){

    requestAnimationFrame(

        animate

    );

    controls.update();

    renderer.render(

        getScene(),

        getCamera()

    );

}

window.initializeViewer =

    initializeViewer;

    