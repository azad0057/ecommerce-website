

let express = require('express');
const { newletterView, newletterDelete, multinewletterDelete, newletterUpdate, editnewletterData, statusnewletterUpdate, singlenewletterView } = require('../../controllers/admin/newletterController');



let newletterRoutes = express.Router();


newletterRoutes.get('/viewnewletter', newletterView);  // http://localhost:8000/web/newletter/viewnewletter
newletterRoutes.delete('/deletenewletter/:id', newletterDelete);  // http://localhost:8000/web/newletter/deletenewletter/:id
newletterRoutes.post('/multideletenewletter', multinewletterDelete);  // http://localhost:8000/web/newletter/multideletenewletter
newletterRoutes.put('/updatenewletter/:id', newletterUpdate);  // http://localhost:8000/web/newletter/updatenewletter/:id

newletterRoutes.get('/editnewletter/:id', editnewletterData); // http:

newletterRoutes.post('/statusupdatenewletter', statusnewletterUpdate);
newletterRoutes.get("/getviewnewletter/:id", singlenewletterView); // http://localhost:8000/web/newletter/getviewnewletter/:id








module.exports={newletterRoutes}
