let express = require('express');
const { userauthRoutes } = require('./userauthRoute');
const { contactRoutes } = require('./contactRoute');
const { userprofileRoutes } = require('./userprofileRoute');
const { homeRoutes } = require('./homeRoute');
const { cartRoute } = require('./cartRoute');
const { wishlistRoute } = require('./wishlistRoute');
const { orderRoute } = require('./orderRoute');
const { webcompanyRoute } = require('./webcompanyRoute');
const { websliderRoute } = require('./websliderRoute');
const { reviewRoute } = require('./reviewRoute');
const { webfaqRoute } = require('./webfaqRoute');
const { whychoosewebRoute } = require('./whychoosewebRoutes');
const { newsletterRoutes } = require('./newsletterRoute');
const { webproductRoute } = require('./webproductRoute');





let webRoute = express.Router();

webRoute.use("/user", userauthRoutes)
webRoute.use("/contact", contactRoutes)
webRoute.use("/contact", contactRoutes)
webRoute.use("/userprofile", userprofileRoutes)
webRoute.use("/home", homeRoutes)
webRoute.use("/cart", cartRoute)
webRoute.use("/wishlist", wishlistRoute)
webRoute.use("/order", orderRoute)
webRoute.use("/webcompany", webcompanyRoute)
webRoute.use("/webslider", websliderRoute)
webRoute.use("/review", reviewRoute)
webRoute.use("/webfaq", webfaqRoute)
webRoute.use("/whychooseweb", whychoosewebRoute)
webRoute.use("/newsletter", newsletterRoutes)
webRoute.use("/webproduct", webproductRoute)


module.exports={webRoute}