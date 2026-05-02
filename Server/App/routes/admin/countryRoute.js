let express = require("express");
const { addCountry } = require("../../controllers/admin/countryController");
const { viewCountry } = require("../../controllers/admin/countryController");
const { deleteCountry } = require("../../controllers/admin/countryController");
const { multiDeleteCountry } = require("../../controllers/admin/countryController");
const { updateCountry } = require("../../controllers/admin/countryController");
const {editData} = require("../../controllers/admin/countryController");
let {statusUpdate} = require("../../controllers/admin/countryController");
let countryRoute = express.Router();

countryRoute.post('/addcountry', addCountry);  // http://localhost:8000/admin/country/addcountry//
countryRoute.get('/viewcountry', viewCountry);  // http://localhost:8000/admin/country/viewcountry
countryRoute.delete('/deletecountry/:id', deleteCountry);  // http://localhost:8000/admin/country/deletecountry/:id
countryRoute.post('/multideletecountry', multiDeleteCountry);  // http://localhost:8000/admin/country/multideletecountry
countryRoute.put('/updatecountry/:id', updateCountry);  // http://localhost:8000/admin/country/updatecountry/:id
countryRoute.get('/editcountry/:id', editData);
countryRoute.post('/statusupdate', statusUpdate);


module.exports = {countryRoute};