const { companyprofileModel } = require("../../models/companyProfileModel");




const getCompanyProfileById = async (req, res) => {
 try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).send({
        status: 0,
        msg: "CompanyProfile ID is required",
      });
    }

    // ✅ Fetch Companyprofile using userId (not _id)
    const Companyprofile = await companyprofileModel.findOne({ _id: id });

    if (!Companyprofile) {
      return res.status(404).send({
        status: 0,
        msg: "Company Profile not found",
      });
    }

    res.send({
      status: 1,
      msg: "Company Profile retrieved successfully",
      Companyprofile,
      staticPath:process.env.COMPANYPROFILEIMAGEPATH,
       
    });
  } catch (error) {
    console.error("Error fetching Companyprofile:", error);
    res.status(500).send({
      status: 0,
      msg: "Error fetching Company profile",
      error: error.message,
    });
  }
};



const CompanyprofileUpdate = async (req, res) => {
  try {
    const { id } = req.params; // userId
    let updObj = { ...req.body };

    if (req.file && req.file.filename) {
      updObj.companyImage = req.file.filename;
    }

    // ✅ Find by userId instead of _id
    let existingCompanyProfile = await companyprofileModel.findOne({ _id: id });

    if (existingCompanyProfile) {
      const updatedCompanyProfile = await companyprofileModel.updateOne(
    {
        _id:id
    },
    {
        $set:updObj
    }
)

      return res.send({
        status: 1,
        msg: "CompanyProfile updated successfully",
        Companyprofile: updatedCompanyProfile,
      });
    } else {
      // ✅ Create new if not exist
      const newCompanyProfile = new companyprofileModel({ _id: id, ...updObj });
      const savedCompanyProfile = await newCompanyProfile.save();

      return res.send({
        status: 1,
        msg: "Company Profile created successfully",
        Companyprofile: savedCompanyProfile,
      });
    }
  } catch (error) {
    console.error(error);
    res.send({
      status: 0,
      msg: "Error updating Company profile",
      error: error.message,
    });
  }
};



module.exports = { getCompanyProfileById, CompanyprofileUpdate };