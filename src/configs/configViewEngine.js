

const express = require('express');
const path = require('path');

const configViewEngine = (app) => {

    // config views folder
    app.set('views', path.join(__dirname, '../view'));

    // config template engine
    app.set('view engine', 'ejs');

    // config static files
    app.use(express.static(path.join(__dirname, '../Public')));
}

module.exports = configViewEngine;