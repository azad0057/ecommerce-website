const { sliderModel } = require("../../models/sliderModel");


viewWebslider= async (req, res) => {
  try {
    let sliderData = await sliderModel.find();       
    obj = {
      status: 1,
      msg: "Slider data fetched",
      sliderData,
     staticPath:process.env.SLIDERIMAGEPATH,
    };
    res.send(obj);
  } catch (err) {
    obj = {
      status: 0,
      msg: "Error fetching Slider data",
      err,
    };
    res.send(obj);
  }
};

module.exports = {viewWebslider};