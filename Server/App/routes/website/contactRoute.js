let express = require('express');
const { contactAdd, contactView, contactDelete, multicontactDelete, contactUpdate, editData, statusUpdate, singleContactView } = require('../../controllers/website/contactController');




let contactRoutes = express.Router();

contactRoutes.post('/addcontact', contactAdd);  // http://localhost:8000/web/contact/addcontact//
contactRoutes.get('/viewcontact', contactView);  // http://localhost:8000/web/contact/viewcontact
contactRoutes.delete('/deletecontact/:id', contactDelete);  // http://localhost:8000/web/contact/deletecontact/:id
contactRoutes.post('/multideletecontact', multicontactDelete);  // http://localhost:8000/web/contact/multideletecontact
contactRoutes.put('/updatecontact/:id', contactUpdate);  // http://localhost:8000/web/contact/updatecontact/:id

contactRoutes.get('/editcontact/:id', editData); // http:

contactRoutes.post('/statusupdate', statusUpdate);
contactRoutes.get("/getviewcontact/:id", singleContactView); // http://localhost:8000/web/contact/getviewcontact/:id








module.exports={contactRoutes}