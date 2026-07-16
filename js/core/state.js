/*
=========================================
CAD-Library
Application State
=========================================
*/

window.state = {

    models: [],

    sources: [],

    categories: [],

    manufacturers: [],

    formats: [],

    aliases: {},

    search: "",

    filters: {

        category: null,

        manufacturer: null,

        source: null,

        format: null

    }

};



window.setModels = function(models){

    window.state.models = models || [];

};



window.setAliases = function(aliases){

    window.state.aliases = aliases || {};

};



window.resetFilters = function(){

    window.state.filters = {

        category: null,

        manufacturer: null,

        source: null,

        format: null

    };

};

const state = {


    models:[],


    searchIndex:{},


    materials:[],


    standards:[],


    software:[],


    sources:[],


    categories:[],


    manufacturers:[],


    formats:[],


    search:"",

    currentPage:1,

    pageSize:20,

    filters:{


        category:null,

        manufacturer:null,

        source:null,

        format:null,

        material:null,

        standard:null,

        software:null

    }


};


window.state = state;