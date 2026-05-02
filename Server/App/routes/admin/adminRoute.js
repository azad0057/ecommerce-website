let express = require('express');
let {colourRoutes} = require('./colourRoutes');
let {materialRoute} = require('./materialRoute');
let {countryRoute} = require('./countryRoute');
let {faqRoute} = require('./faqRoute');
let {categoryRoute} = require('./categoryRoute');
let {subcategoryRoute} = require('./subcategoryRoute');
const { whychooseRoute } = require('./whychooseRoute');
let {sliderRoute} = require('./sliderRoute');
let {testimonialRoute} = require('./testimonialRoutes');
const { subsubcategoryRoute } = require('./subsubcategoryRoute');
const { productRoute } = require('./productRoute');
const { adminauthRoutes } = require('./adminauthRoute');
const { profileRoutes } = require('./profileRoute');
const { companyprofileRoutes } = require('./companyprofileRoute');
const { newletterRoutes } = require('./newletterRoute');
const { userwebRoutes } = require('./userwebRoute');



let adminRoute = express.Router();

adminRoute.use('/auth', adminauthRoutes);
adminRoute.use('/colour', colourRoutes);
adminRoute.use('/material', materialRoute);
adminRoute.use('/country', countryRoute);
adminRoute.use('/faqs', faqRoute);
adminRoute.use('/category', categoryRoute);
adminRoute.use('/subcategory', subcategoryRoute);
adminRoute.use('/subsubcategory', subsubcategoryRoute);
adminRoute.use('/slider', sliderRoute);
adminRoute.use('/whychoose', whychooseRoute);
adminRoute.use('/testimonial', testimonialRoute);
adminRoute.use('/product', productRoute);

adminRoute.use('/profile', profileRoutes);
adminRoute.use( '/companyprofile', companyprofileRoutes)
adminRoute.use('/newletter', newletterRoutes);
adminRoute.use('/userweb', userwebRoutes);



module.exports = {adminRoute};