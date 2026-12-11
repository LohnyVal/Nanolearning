const mongoose = require("mongoose");


const userSchema = new mongoose.Schema({
    email: String,
    password: String,
    username: {
        type: String,
        required: true
    },
    completed: {
        type: [Number],
        default: []
    }
})


module.exports = mongoose.model("User", userSchema);