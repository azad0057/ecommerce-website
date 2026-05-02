let express = require('express');
const { viewWebslider } = require('../../controllers/website/websilderController');



let websliderRoute = express.Router();



websliderRoute.get('/viewwebslider', viewWebslider );  // http://localhost:8000/web/webslider/viewwebslider

module.exports = {websliderRoute};
