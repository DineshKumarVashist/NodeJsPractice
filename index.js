import express from "express";
const app = express();
import mongoose  from "mongoose";
import contactModel from "./models/contact.model.js";
import contactsRouter from "./routes/contacts.routes.js";
import {connectDB} from "./config/db.js";


app.set("view engine","ejs");
app.use(express.urlencoded({"extended":false}))
app.use(express.static("public"));
//app.set("views","./my-views"); if we want to use any other folder for views templates (.ejs files)


connectDB();

app.use("/",contactsRouter);


app.listen(process.env.PORT,()=>{
    console.log("application started at port 3000");
})


