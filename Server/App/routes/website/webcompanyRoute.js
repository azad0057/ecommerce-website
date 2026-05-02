let express = require('express');
const { viewcompanyAddress } = require('../../controllers/website/webcompanyController');

let webcompanyRoute = express.Router();



webcompanyRoute.get('/viewwebcompany', viewcompanyAddress );  // http://localhost:8000/web/webcompany/viewwebcompany

module.exports = {webcompanyRoute};