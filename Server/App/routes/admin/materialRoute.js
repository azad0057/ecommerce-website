let express = require('express');
let {materialAdd} = require('../../controllers/admin/materialController');
let {materialView} = require('../../controllers/admin/materialController');
let {materialDelete} = require('../../controllers/admin/materialController');
let {materialUpdate} = require('../../controllers/admin/materialController');
let {multimaterialDelete} = require('../../controllers/admin/materialController');
let {editData} = require('../../controllers/admin/materialController');
let {statusUpdate} = require('../../controllers/admin/materialController');
let materialRoute = express.Router();


materialRoute.post('/addmaterial', materialAdd);  // http://localhost:8000/admin/material/addmaterial//
materialRoute.get('/viewmaterial', materialView);  // http://localhost:8000/admin/material/viewmaterial
materialRoute.delete('/deletematerial/:id', materialDelete);  // http://localhost:8000/admin/material/deletematerial/:id
materialRoute.post('/multideletematerial', multimaterialDelete);  // http://localhost:8000/admin/material/multideletematerial
materialRoute.put('/updatematerial/:id', materialUpdate);  // http://localhost:8000/admin/material/updatematerial/:id
materialRoute.get('/editmaterial/:id', editData);
materialRoute.post('/statusupdate', statusUpdate);
module.exports = {materialRoute};