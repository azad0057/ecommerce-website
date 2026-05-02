let express = require('express');
const multer  = require('multer')
let {sliderAdd} = require('../../controllers/admin/sliderController');
let {sliderView} = require('../../controllers/admin/sliderController');
let {sliderDelete} = require('../../controllers/admin/sliderController');
let {sliderUpdate} = require('../../controllers/admin/sliderController');
let {multisliderDelete} = require('../../controllers/admin/sliderController');
let {editData} = require('../../controllers/admin/sliderController');
let {statusUpdate} = require('../../controllers/admin/sliderController');

let sliderRoute = express.Router();


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/slider')
  },
  filename: function (req, file, cb) {
    
    cb(null, Date.now() + file.originalname)
  }
})

const upload = multer({ storage: storage })






// const upload = multer({ dest: 'uploads/slider' })

sliderRoute.post('/addslider',upload.single('categoryImage'), sliderAdd);  // http://localhost:8000/admin/slider/addslider//
sliderRoute.get('/viewslider', sliderView);  // http://localhost:8000/admin/slider/viewslider
sliderRoute.delete('/deleteslider/:id', sliderDelete);  // http://localhost:8000/admin/slider/deleteslider/:id
sliderRoute.post('/multideleteslider', multisliderDelete);  // http://localhost:8000/admin/slider/multideleteslider
sliderRoute.put('/updateslider/:id',upload.single('categoryImage'), sliderUpdate);  // http://localhost:8000/admin/slider/updateslider/:id

sliderRoute.get('/editslider/:id', editData); // http:

sliderRoute.post('/statusupdate', statusUpdate);







module.exports = {sliderRoute};