const { profileModel } = require("../../models/profileModel");



const getProfileById = async (req, res) => {
 try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).send({
        status: 0,
        msg: "Profile ID is required",
      });
    }

    // ✅ Fetch profile using userId (not _id)
    const profile = await profileModel.findOne({ _id: id });

    if (!profile) {
      return res.status(404).send({
        status: 0,
        msg: "Profile not found",
      });
    }

    res.send({
      status: 1,
      msg: "Profile retrieved successfully",
      profile,
       staticPath:process.env.PROFILEIMAGEPATH,
    });
  } catch (error) {
    console.error("Error fetching profile:", error);
    res.status(500).send({
      status: 0,
      msg: "Error fetching profile",
      error: error.message,
    });
  }
};



const profileUpdate = async (req, res) => {
  try {
    const { id } = req.params; // userId
    let updObj = { ...req.body };

    if (req.file && req.file.filename) {
      updObj.categoryImage = req.file.filename;
    }

    // ✅ Find by userId instead of _id
    let existingProfile = await profileModel.findOne({ _id: id });

    if (existingProfile) {
      const updatedProfile = await profileModel.updateOne(
    {
        _id:id
    },
    {
        $set:updObj
    }
)

      return res.send({
        status: 1,
        msg: "Profile updated successfully",
        profile: updatedProfile,
      });
    } else {
      // ✅ Create new if not exist
      const newProfile = new profileModel({ _id: id, ...updObj });
      const savedProfile = await newProfile.save();

      return res.send({
        status: 1,
        msg: "Profile created successfully",
        profile: savedProfile,
      });
    }
  } catch (error) {
    console.error(error);
    res.send({
      status: 0,
      msg: "Error updating profile",
      error: error.message,
    });
  }
};



module.exports = { getProfileById, profileUpdate };