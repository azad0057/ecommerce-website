const {whychooseModel} = require("../../models/whychooseModel")

viewWhychooseUs= async (req, res) => {
  try {
    let companyData = await whychooseModel.find();       
    obj = {
      status: 1,
      msg: "Why Choose Us data fetched",
      companyData,
      staticPath:process.env.WHYCHOOSEIMAGEPATH,
    };
    res.send(obj);
  } catch (err) {
    obj = {
      status: 0,
      msg: "Error fetching Why Choose Us data",
      err,
    };
    res.send(obj);
  }
};

module.exports = {viewWhychooseUs};