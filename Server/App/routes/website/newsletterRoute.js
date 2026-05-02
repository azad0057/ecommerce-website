let express = require('express');
const { newsletterAdd } = require('../../controllers/website/newsletterController');




let newsletterRoutes = express.Router();

newsletterRoutes.post('/addnewletter', newsletterAdd);  // http://localhost:8000/web/newsletter/addnewletter//




module.exports={newsletterRoutes}