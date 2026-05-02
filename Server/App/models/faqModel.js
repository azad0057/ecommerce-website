const mongoose = require("mongoose");

const faqsSchema = new mongoose.Schema({
    question: {  
        type: String,
        required: [true, "Question is required"],
        unique: true
    },
    answer: {
        type: String,
        required: [true, "Answer is required"],
        unique: true
    },

    orderStatus: {
        type: Number,
        
    },

    statusName: {
        type: Boolean,
        default: true
    }
});

// Prevent OverwriteModelError when Nodemon restarts
const faqsModel = mongoose.model("faqs", faqsSchema);

module.exports = { faqsModel };
