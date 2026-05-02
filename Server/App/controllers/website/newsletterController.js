const { newsletterModel } = require("../../models/newsletterModel");

let newsletterAdd = async (req, res) => {
  try {
    // Create and save contact document
    const newsletter = new newsletterModel(req.body);
    const savedNewsletter = await newsletter.save();
    res.send({
      status: 1,
      msg: "Thank you for subscribing to our newsletter!",
       savedNewsletter,
    });
  } catch (err) {
    let errMessage = "Something went wrong";

    if (err.code === 11000) {
      errMessage = "This email or phone number already exists";
    } else if (err.errors) {
     
      if (err.errors.Email) errMessage = err.errors.Email.message;
      if (err.errors.Phone) errMessage = err.errors.Phone.message;
    }

    res.send({
      status: 0,
      errMessage,
    });
  }
};















module.exports = {newsletterAdd};