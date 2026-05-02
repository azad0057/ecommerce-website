let express = require("express")
let {faqAdd, addFaq, viewFaq, deleteFaq, multiDeleteFaq, updateFaq} = require("../../controllers/admin/faqController");
let {faqView} = require("../../controllers/admin/faqController");
let {faqDelete} = require("../../controllers/admin/faqController");
let {multifaDelete} = require("../../controllers/admin/faqController");
let {faqUpdate} = require("../../controllers/admin/faqController");
let {editData} = require("../../controllers/admin/faqController");
let {statusUpdate} = require("../../controllers/admin/faqController");
let faqRoute = express.Router();


faqRoute.post('/addfaqs', addFaq);  // http://localhost:8000/admin/faq/addfaqs//
faqRoute.get('/viewfaqs', viewFaq);  // http://localhost:8000/admin/faq/viewfaqs
faqRoute.delete('/deletefaqs/:id', deleteFaq);  // http://localhost:8000/admin/faq/deletefaqs/:id
faqRoute.post('/multideletefaqs', multiDeleteFaq);  // http://localhost:8000/admin/faq/multideletefaqs
faqRoute.put('/updatefaqs/:id', updateFaq);  // http://localhost:8000/admin/faq/updatefaqs/:id
faqRoute.get('/editfaq/:id', editData);
faqRoute.post('/statusupdate', statusUpdate);
module.exports = {faqRoute};








