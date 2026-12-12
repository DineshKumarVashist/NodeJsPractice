import express from "express";
const app = express();
import mongoose  from "mongoose";
import contactModel from "./models/contact.model.js";
import contactsRouter from "./routes/contacts.routes.js";
import {connectDB} from "./config/db.js";
import session from "express-session";
import bcrypt from "bcrypt";



app.set("view engine","ejs");
app.use(express.urlencoded({"extended":false}))
app.use(express.static("public"));
//app.set("views","./my-views"); if we want to use any other folder for views templates (.ejs files)

app.use(session({
    secret:"mysecretkey",
    resave:false,
    saveUninitialized:false,
    cookie:{maxAge:20000}
}));


connectDB();

app.use("/",contactsRouter);

app.get("/set-session",(req,res)=>{
    req.session.username = "Dinesh";
    res.redirect("/");
});

app.get("/delete-session",(req,res)=>{
    req.session.destroy();
    res.redirect("/");
});

//this middleware is a default fallback if no routes matches 
app.use((req,res)=>{
    res.send("<h1>Error 404: Page Not Found</h1>");
})

//if there is any other dynamic non catched error in code 
// then this application level error handler gets executed

app.use((err,req,res,next)=>{
    console.log(err.static);//for developer logging
    res.status(500).send("Something Broke!");
    //next();
})


app.listen(process.env.PORT,()=>{
    console.log("application started at port 3000");
})


