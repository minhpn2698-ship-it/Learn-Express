
require('dotenv').config();

// Init express app
const express = require('express'); // express là bộ công cụ
const path = require('path');
const configViewEngine = require('./configs/configViewEngine');

// Set port
const app = express();              // express() tạo server ; app là server
const port =process.env.PORT || 3000;


//config
configViewEngine(app);
 

// Connect to MongoDB
const mongoose = require('mongoose');




const routes = require('./routes/web');
app.use('/', routes);





//Middleware parse JSON
app.use(express.json());

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});