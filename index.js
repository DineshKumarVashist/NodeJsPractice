import express from "express";
const app = express();
import mongoose  from "mongoose";
import contactModel from "./models/contact.model.js";
import contactsRouter from "./routes/contacts.routes.js";
import {connectDB} from "./config/db.js";
import session from "express-session";
import bcrypt from "bcrypt";
import minifyHTML from 'express-minify-html-terser'
//import compression for compressing json response sent by http request
import compression from "compression";



app.set("view engine","ejs");
app.use(express.urlencoded({"extended":false}))
app.use(express.static("public"));

//for client side caching of all public files like css js and images we use max age 
app.use(express.static("public",{maxAge : '30d'})); //30 days

//app.set("views","./my-views"); if we want to use any other folder for views templates (.ejs files)

app.use(session({
    secret:"mysecretkey",
    resave:false,
    saveUninitialized:false,
    cookie:{maxAge:200000000}
}));

//use compression function as a middelware which will compress all json responses
//this package uses two techiques gzip and br(brotli) (for max compression)
app.use(compression())

//we can set the amount of compression required by setting limit in compression configuration
app.use(compression({
    limit : 9, //value is from 1 to 9 (max compression)
    threshold : 10 * 1024 // if our data is more then this value then only compress it 
}))

//if we want to filter some routes where we do not want compression we can do so
app.use(compression({filter : shouldCompress}))

function shouldCompress(req,res){
    if(req.headers["x-no-compression"])
        return false;
    //normal flow where it compress
    return compression.filter(req,res);
}

connectDB();

//code minify here is used to minify all html rendered output
app.use(minifyHTML({
    override:      true,
    exception_url: false,
    htmlMinifier: {
        removeComments:            true,
        collapseWhitespace:        true,
        collapseBooleanAttributes: true,
        removeAttributeQuotes:     true,
        removeEmptyAttributes:     true,
        minifyJS:                  true
    }
}));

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


