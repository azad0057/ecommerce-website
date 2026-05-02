const { testimonialModel } = require("../../models/testimonialModel");



viewReview= async (req, res) => {
  try {
    let reviewData = await testimonialModel.find();       
    obj = {
      status: 1,
      msg: "Review data fetched",
      reviewData,
     staticPath:process.env.TESTIMONIALIMAGEPATH,
    };
    res.send(obj);
  } catch (err) {
    obj = {
      status: 0,
      msg: "Error fetching Review data",
      err,
    };
    res.send(obj);
  }
};

module.exports = {viewReview};