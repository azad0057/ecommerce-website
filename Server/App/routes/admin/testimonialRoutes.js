let express = require('express');
const multer  = require('multer')
let {testimonialAdd} = require('../../controllers/admin/testimonialController');
let {testimonialView} = require('../../controllers/admin/testimonialController');
let {testimonialDelete} = require('../../controllers/admin/testimonialController');
let {testimonialUpdate} = require('../../controllers/admin/testimonialController');
let {multitestimonialDelete} = require('../../controllers/admin/testimonialController');
let {editData} = require('../../controllers/admin/testimonialController');
let {statusUpdate} = require('../../controllers/admin/testimonialController');

let testimonialRoute = express.Router();


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/testimonial')
  },
  filename: function (req, file, cb) {
    
    cb(null, Date.now() + file.originalname)
  }
})

const upload = multer({ storage: storage })






// const upload = multer({ dest: 'uploads/testimonial' })

testimonialRoute.post('/addtestimonial',upload.single('categoryImage'), testimonialAdd);  // http://localhost:8000/admin/testimonial/addtestimonial//
testimonialRoute.get('/viewtestimonial', testimonialView);  // http://localhost:8000/admin/testimonial/viewtestimonial
testimonialRoute.delete('/deletetestimonial/:id', testimonialDelete);  // http://localhost:8000/admin/testimonial/deletetestimonial/:id
testimonialRoute.post('/multideletetestimonial', multitestimonialDelete);  // http://localhost:8000/admin/testimonial/multideletetestimonial
testimonialRoute.put('/updatetestimonial/:id',upload.single('categoryImage'), testimonialUpdate);  // http://localhost:8000/admin/testimonial/updatetestimonial/:id

testimonialRoute.get('/edittestimonial/:id', editData); // http:

testimonialRoute.post('/statusupdate', statusUpdate);







module.exports = {testimonialRoute};