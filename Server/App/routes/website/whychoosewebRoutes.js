let express = require('express');
const { viewWhychooseUs } = require('../../controllers/website/whychoosewebController');


let whychoosewebRoute = express.Router();



whychoosewebRoute.get('/viewwhychooseweb', viewWhychooseUs );  // http://localhost:8000/web/whychooseweb/viewwhychooseweb
module.exports = {whychoosewebRoute};