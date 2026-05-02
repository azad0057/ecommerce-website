const { userModel } = require("../../models/userModel");
const { userprofileModel } = require("../../models/userprofileModel");
const jwt = require("jsonwebtoken");


const getuserProfileById = async (req, res) => {
  try {
   
    const {id} = req.body

    
    if (!id) {
      return res.status(400).send({ status: 0, msg: "User ID is missing from the request URL." });
    }
    
  
    const profile = await userprofileModel.findOne({ _id: id });

    if (!profile) {
    
      return res.status(404).send({ status: 0, msg: "Profile not found for this ID." });
    }

  
    res.send({
      status: 1,
      msg: "Profile retrieved successfully",
      profile,
      
    });
  } catch (error) {
    console.error("Error fetching profile:", error);
    res.status(500).send({
      status: 0,
      msg: "Internal Server Error: Could not fetch profile.",
      error: error.message,
    });
  }
};

// const userprofileUpdate = async (req, res) => {
//   try {
//     const { id, email } = req.body;

//     if (!id) {
//       return res.send({
//         status: 0,
//         msg: "User ID missing.",
//       });
//     }

//     const updObj = { ...req.body };
//      checkEmail = await userModel.findOne({email})

//     const token = jwt.sign({ id:checkEmail._id  }, process.env.TOKENKEY, { expiresIn: "7d" });

//     if (checkEmail) {
//       const updatedProfile = await userprofileModel.findByIdAndUpdate(
//         id,
//         { $set: updObj },
//         { new: true }
//       );

//       return res.send({
//         status: 1,
//         msg: "Profile updated successfully",
//         profile: updatedProfile,
//         token,
//       });
//     } else {
//       const newProfile = new userprofileModel({ _id: id, ...updObj });
//       const savedProfile = await newProfile.save();

//       return res.send({
//         status: 1,
//         msg: "Profile created successfully",
//         savedProfile,
//         token,
//       });
//     }
//   } catch (error) {
//     console.error(error);
//     res.send({
//       status: 0,
//       msg: "Error updating profile",
//       error: error.message,
//     });
//   }
// };








const userprofileUpdate = async (req, res) => {
  try {
    
    const { id, email} = req.body;
   

    if (!id) {
      return res.status(400).send({ status: 0, msg: "User ID missing." });
    }

    // 🧠 Try to find user by ID or email (safer)
    let checkUser = await userModel.findById(id);
    if (!checkUser && email) {
      checkUser = await userModel.findOne({ email });
    }

    if (!checkUser) {
      console.warn("⚠️ User not found in userModel — using provided ID for token.");
    }

    // 🎫 Always generate a token (even if userModel entry missing)
    const token = jwt.sign(
      { id: checkUser ? checkUser._id : id },
      process.env.TOKENKEY,
      { expiresIn: "7d" }
    );

    const updObj = {id, ...req.body };


    // 🧩 Try to find existing profile
    const existingProfile = await userprofileModel.findById(id);

    if (existingProfile) {
      const updatedProfile = await userprofileModel.findByIdAndUpdate(
        id,
        { $set: updObj },
        { new: true }
      );

      return res.send({
        status: 1,
        msg: "Profile updated successfully.",
        profile: updatedProfile,
        token,
      });
    } else {
      const newProfile = new userprofileModel({ _id: id,  ...updObj });
      const savedProfile = await newProfile.save();

      return res.send({
        status: 1,
        msg: "Profile created successfully.",
        savedProfile,
        token,
      });
    }
  } catch (error) {
    console.error("Error updating profile:", error);
    res.status(500).send({
      status: 0,
      msg: "Error updating profile.",
      error: error.message,
    });
  }
};


module.exports = { getuserProfileById, userprofileUpdate };
