const { companyprofileModel } = require("../../models/companyProfileModel");

viewcompanyAddress= async (req, res) => {
  try {
    let companyData = await companyprofileModel.find();
    obj = {
      status: 1,
      msg: "Company Address fetched",
      companyData,
      staticPath:process.env.COMPANYPROFILEIMAGEPATH,
    };
    res.send(obj);
  } catch (err) {
    obj = {
      status: 0,
      msg: "Error fetching company address",
      err,
    };
    res.send(obj);
  }
};

module.exports = {viewcompanyAddress};