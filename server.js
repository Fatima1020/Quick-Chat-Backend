const dotenv = require('dotenv');
dotenv.config({path: './config.env'});

const dbconfig = require('./config/dbConfig');

// Making sure it is stored/called into this variable
console.log("conn string: " + dbconfig)

const server = require('./app')

const port = process.env.PORT_NUMBER || 3000;

server.listen(port, () => {
    console.log('Listening to requests on PORT: ' + port);
});