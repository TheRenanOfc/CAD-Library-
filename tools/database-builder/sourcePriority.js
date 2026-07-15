/*
=========================================
CAD-Library
Source Priority System
=========================================
*/


const SOURCE_PRIORITY = {


    manufacturer:100,

    traceparts:80,

    grabcad:60,

    local:10


};





function getSourcePriority(source){


    return (

        SOURCE_PRIORITY[source]

        ||

        0

    );


}





function sortBySourcePriority(models){


    return models.sort(

        (a,b)=>

        getSourcePriority(
            b.source
        )

        -

        getSourcePriority(
            a.source
        )

    );


}





export {

    sortBySourcePriority

};