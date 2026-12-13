import express from "express";
const app = express();
import {connectDB} from "./config/db.js";
import csrfToken from "csurf";
import cookieParser from "cookie-parser";

app.set("view engine","ejs");
app.use(express.urlencoded({"extended":false}))
app.use(express.static("public"));
//app.set("views","./my-views"); if we want to use any other folder for views templates (.ejs files)

app.use(cookieParser());
const csrfProtection = csrfToken({cookie:true});



connectDB();

app.get("/login",csrfProtection,(req,res)=>{
    const csrfToken = req.csrfToken();
    res.render("login",{csrfToken,error:null});
});

app.post("/login",csrfProtection,(req,res)=>{
    res.send("Sucess");
}); 

//this middleware is a default fallback if no routes matches 
app.use((req,res)=>{
    res.send("<h1>Error 404: Page Not Found</h1>");
})

//if there is any other dynamic non catched error in code 
// then this application level error handler gets executed

app.use((err,req,res,next)=>{
    console.log(err.stack);//for developer logging
    res.status(500).send("Something Broke!",err.msg);
    next();
})


app.listen(process.env.PORT,()=>{
    console.log("application started at port 3000");
})


