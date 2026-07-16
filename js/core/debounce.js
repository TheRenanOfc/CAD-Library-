/*
=========================================
CAD-Library
Debounce
=========================================
*/

function debounce(callback, delay){

    let timer;

    return (...args)=>{

        clearTimeout(timer);

        timer = setTimeout(()=>{

            callback(...args);

        }, delay);

    };

}

window.debounce = debounce;