

let express = require('express');
const { viewWebuser, usercontactDelete, userstatusUpdate, multiuserDelete } = require('../../controllers/admin/webuserController');



let userwebRoutes = express.Router();


userwebRoutes.get('/viewuserweb',viewWebuser );  // http://localhost:8000/web/userweb/viewuserweb

userwebRoutes.delete('/deleteuserweb/:id', usercontactDelete);  // http://localhost:8000/web/userweb/deleteuserweb/:id
userwebRoutes.post('/multideleteuserweb', multiuserDelete);

userwebRoutes.post('/statusupdateuserweb', userstatusUpdate);







module.exports={userwebRoutes}
