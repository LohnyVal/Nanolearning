require("dotenv").config();
const mongoose = require("mongoose");

const Lesson = require("./model/Lesson");
const lessonData = require("./data/lesson");

const MONGO_URI = process.env.MONGODB;

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);

    await Lesson.deleteMany({});
    await Lesson.insertMany(lessonData);

    console.log(`Successfully seeded ${lessonData.length} lessons!`);

  } catch (error) {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();