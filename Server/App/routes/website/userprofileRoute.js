let express = require('express');
const { getuserProfileById, userprofileUpdate } = require('../../controllers/website/userprofileController');
const { checkToken } = require('../../middleware/checkToken');





let userprofileRoutes = express.Router();







userprofileRoutes.post("/getuserprofile", checkToken, getuserProfileById);


userprofileRoutes.put('/updateuserprofile', checkToken, userprofileUpdate);

module.exports={userprofileRoutes}
