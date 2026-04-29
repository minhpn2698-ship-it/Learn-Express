
require('dotenv').config();

// Init express app
const express = require('express'); // express là bộ công cụ
const path = require('path');
const configViewEngine = require('./src/configs/configViewEngine');
const webRoute=require('./src/routes/web');

// Set port
const app = express();              // express() tạo server ; app là server
const port =process.env.PORT || 3000;


//config
configViewEngine(app);

app.use('/',webRoute);


app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});