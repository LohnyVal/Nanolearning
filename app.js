const express = require("express");
const argon2 = require("argon2");
const mongoose = require("mongoose");
const PDFdocument = require("pdfkit")
const jwt = require("jsonwebtoken")
const cookieParser = require("cookie-parser")



require("dotenv").config()
mongoose.connect(process.env.MONGODB)

const User = require("./model/User");
const lessons = require("./data/lesson")
const Question = require("./model/Question");
const Answer = require("./model/Answer")


const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({extended:true}));
app.use(express.static("public"));
app.use(cookieParser())

 


app.get("/", (req, res) =>{
    res.render("index");
});


app.get("/portal", (req, res) =>{
    const totalTime = lessons.reduce((sum, lesson) => sum + lesson.time, 0)
    const done = lessons.filter(l => l.status === "ok").length;
    const percent = Math.round(done / lessons.length * 100);

    res.render("portal", {lessons, totalTime, done, percent});
});


app.get("/register", (req, res) =>{
    res.render("register", {error: null, email:""});
});


app.get("/lesson/:id", (req, res) => {
    const id = Number(req.params.id);
    const lesson = lessons.find(l => l.id === id);

    const done = lessons.filter(l => l.status === "ok").length;
    const percent = Math.round(id / lessons.length * 100);

    if (!lesson) {
        return res.status(404).send("Fant ikke leksjonen");
    }

    if(lesson.status !== "ok"){
        lesson.status = "cur"
    }

    res.render("lesson", {
        lesson,
        total: lessons.length,
        prevId: id > 1 ? id - 1 : null,
        prevId: id > 1 ? id - 1 : null,
        nextId: id < lessons.length ? id + 1 : null ,
        done,
        percent
    });
});


app.get("/answers", async (req, res) =>{
    const answer_count = await Answer.countDocuments({isCorrect: true})
    const get_all_answers = await Answer.countDocuments();
    res.render("answers", {answer_count, get_all_answers})
})

app.get("/quiz/:id", async (req, res) =>{
    const id = Number(req.params.id);
    const get_quiz = await mongoose.connection.db.collection("quizzes").findOne({_id: "nano-quiz"})

    const get_total_question = get_quiz.questions.length;
    const percent = Math.round(id / get_total_question * 100) // Gjør om id og lengden til percent slik at det er enklet å se hvor langt man har kommet på quizzen
    

    
    if(!Number.isInteger(id) || id < 1 || id > get_total_question){ // Skjekk om id er et nummer, om id er mindre en null og er høyere enn lengden på quizzen
        return res.send(`Du har gått inn på en sude uten quiz! Du må velge velge mellom 1 - ${get_total_question}`)
    }
    
    const currentQuestion = get_quiz.questions[id - 1] // Dette henter spørsmål basert på id og siden sprøsmål starter på 0 må vi - 1 for hver gang
    res.render("quiz", {id, percent, currentQuestion, get_total_question})
})



app.get("/certificate", (req, res) =>{
    const allDone = lessons.every(l => l.status === "ok")
    if(!allDone){
        return res.redirect("/portal")
    }
    res.render("certificate")
})


app.post("/quiz/:id/validation", async (req, res) =>{
    const id = Number(req.params.id);
    const {answer} = req.body;
    const get_quiz = await mongoose.connection.db.collection("quizzes").findOne({_id: "nano-quiz"}) // Henter alle sprøsmål og svar fra database
    const total = get_quiz.questions.length;
    const currentQuestion = get_quiz.questions[id - 1]
    const isCorrect = currentQuestion.correct_answer === answer;

    await Answer.findOneAndUpdate(
        {userId: req.userId, questionId: id},
        {answer, isCorrect},
        {upsert: true}
    )  
    
    if(id >= total){
        return res.redirect("/answers")
    }else{
        return res.redirect(`/quiz/${id + 1}`)
    }   
    
})




app.post("/", async (req, res) =>{
    const {email, password} = req.body;

    const user = await User.findOne({email});
    if(!user){
        return res.status(401).render("index");
    }

    const correctPassword = await argon2.verify(user.password, password);
    if(!correctPassword){
        return res.status(401).redirect("/");
    }

    
    

    res.redirect("/portal")
});





app.post("/register", async (req, res) =>{
    const {email, password, confirmPassword} = req.body;

    const get_username_by_email = email.split("@")[0];
    const username = get_username_by_email

    console.log(get_username_by_email)

    if(password !== confirmPassword){
        return res.status(400).render("register", {
            error: "Passwords do not match",
            email
        })
    }else{
        const hash = await argon2.hash(password);
        const user = User.insertOne({
            email,
            password: hash,
            username: username
        })
        res.redirect("/")
    }


})


app.post("/lesson/:id/done", (req, res) =>{
    const id = Number(req.params.id);
    const lesson = lessons.find(l => l.id === id);
    if(!lesson){
        return res.send("There is no such lesson in this nanoteaching website!")
    }

    lesson.status = "ok";

    res.redirect(id < lessons.length ? `/lesson/${id + 1}` : "/certificate")
})



app.post("/reset", (req, res) =>{
    lessons.forEach(l => l.status = "locked");
    res.redirect("/portal")
})





app.listen(process.env.PORT)