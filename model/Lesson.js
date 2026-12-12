
const mongoose = require("mongoose");

const lessonSchema = new mongoose.Schema({
    id: Number,
    number: Number,
    title: String,
    title_option: String,
    time: Number,
    category: String,
    description: String,
    description_option: String,
    description_argument: String,
    usage_area: String,
    commands: [
        {
            cmd: String,
            text: String
        }
    ],
    examples: [
        {
            cmd: String,
            text: String
        }
    ],
    tree: String
});

module.exports = mongoose.model("Lesson", lessonSchema);
