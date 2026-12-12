const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema({
    userId: String,
    lessonId:  Number,
    status: String
})


module.exports = mongoose.model("Progress", progressSchema)