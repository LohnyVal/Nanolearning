const mongoose = require("mongoose");


const answerSchema = new mongoose.Schema({
    userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
    },
    questionId: {
        type: Number,
        required: true
    },
    answer: {
        type: String,
        required: true
    },
    isCorrect: {
        type: Boolean,
        required: true
    }

}, {timestamps: true})



module.exports = mongoose.model("Answer", answerSchema);