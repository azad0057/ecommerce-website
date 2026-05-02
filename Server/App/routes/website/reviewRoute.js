let express = require('express');
const { viewReview } = require('../../controllers/website/reviewController');



let reviewRoute = express.Router();



reviewRoute.get('/viewreview', viewReview );  // http://localhost:8000/web/review/viewreview

module.exports = {reviewRoute};

