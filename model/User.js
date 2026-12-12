const mongoose = require("mongoose");


const userSchema = new mongoose.Schema({
    email: String,
    password: String,
    username: {
        type: String,
        required: true
    },
    completed: {
        type: [mongoose.Schema.Types.ObjectId],
        default: []
    }
})


module.exports = mongoose.model("User", userSchema);