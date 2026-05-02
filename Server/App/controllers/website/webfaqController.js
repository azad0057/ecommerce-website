let {faqsModel} = require('../../models/faqModel')

viewWebfaq= async (req, res) => {
  try {
    let companyData = await  faqsModel.find();       
    obj = {
      status: 1,
      msg: " FAQ data fetched",
      companyData,
      
    };
    res.send(obj);
  } catch (err) {
    obj = {
      status: 0,
      msg: "Error fetching FAQ data",
      err,
    };
    res.send(obj);
  }
};

module.exports = {viewWebfaq};