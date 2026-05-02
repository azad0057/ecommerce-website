let express = require('express');
let {colourAdd} = require('../../controllers/admin/colourController');
let {colourView} = require('../../controllers/admin/colourController');
let {colourDelete} = require('../../controllers/admin/colourController');
let {colourUpdate} = require('../../controllers/admin/colourController');
let {multicolourDelete} = require('../../controllers/admin/colourController');
let {editData} = require('../../controllers/admin/colourController');
let {statusUpdate} = require('../../controllers/admin/colourController');
let colourRoutes = express.Router();




colourRoutes.post('/addcolour', colourAdd);  // http://localhost:8000/admin/colour/addcolour//
colourRoutes.get('/viewcolour', colourView);  // http://localhost:8000/admin/colour/viewcolour
colourRoutes.delete('/deletecolour/:id', colourDelete);  // http://localhost:8000/admin/colour/deletecolour/:id
colourRoutes.post('/multideletecolour', multicolourDelete);  // http://localhost:8000/admin/colour/multideletecolour
colourRoutes.put('/updatecolour/:id', colourUpdate);  // http://localhost:8000/admin/colour/updatecolour/:id

colourRoutes.get('/editcolour/:id', editData); // http:

colourRoutes.post('/statusupdate', statusUpdate);



module.exports = {colourRoutes};