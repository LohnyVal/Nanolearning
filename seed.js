require("dotenv").config();
const mongoose = require("mongoose");
 
const MONGO_URI = process.env.MONGODB;
 
const questions = [
  {
    id: 1,
    question: "Hvilken kommando leser filer og viser innholde i filen?",
    options: ["pwd", "man", "cat", "cd"],
    correct_answer: "cat"
  },
  {
    id: 2,
    question: "Hvilken kommando lager en fil?",
    options: ["mkdir", "ls", "pwd", "touch"],
    correct_answer: "touch"
  },
  {
    id: 3,
    question: "Hvilken kommando åpner opp kommando manualen?",
    options: ["man", "cd", "mkdir", "ls"],
    correct_answer: "man"
  },
  {
    id: 4,
    question: "Hvilken kommando viser innholde i en mappe?",
    options: ["cd", "ls", "mkdir", "cat"],
    correct_answer: "ls"
  },
  {
    id: 5,
    question: "Hva gjør ls -a?",
    options: ["Flytter til en mappe", "Leser filer og viser innhold", "Åpner en mappe", "Viser sjulte filer"],
    correct_answer: "Viser sjulte filer"
  },
  {
    id: 6,
    question: "Hva gjør man mkdir?",
    options: ["Viser alle filer i en mappe", "Viser hva kommandoen gjør", "Oppretter flere mapper", "Ingenting"],
    correct_answer: "Viser hva kommandoen gjør"
  }
  
];
 
async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
 
    const collection = mongoose.connection.db.collection("quizzes");
 
    await collection.updateOne(
      { _id: "nano-quiz" },
      {
        $set: {
          questions,
          updatedAt: new Date()
        },
        $setOnInsert: {
          createdAt: new Date()
        }
      },
      { upsert: true }
    );
 
    console.log(`Successfully seeded ${questions.length} questions!`);
 
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
 
seed();