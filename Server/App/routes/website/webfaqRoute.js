let express = require('express');
const { viewWebfaq } = require('../../controllers/website/webfaqController');



let webfaqRoute = express.Router();



webfaqRoute.get('/viewwebfaq', viewWebfaq );  // http://localhost:8000/web/webfaq/viewwebfaq

module.exports = {webfaqRoute};