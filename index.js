import express from "express";
const app = express();
import mongoose  from "mongoose";
import contactModel from "./models/contact.model.js";


app.set("view engine","ejs");
app.use(express.urlencoded({"extended":false}))
app.use(express.static("public"));
//app.set("views","./my-views"); if we want to use any other folder for views templates (.ejs files)


mongoose.connect("mongodb://127.0.0.1:27017/contacts-crud").then(()=>{
    console.log("database connected");
})

app.get("/",async (req,res)=>{
    const contacts = await contactModel.find();
    console.log(contacts.length)
    res.render("home", { contacts, counter: 1, hasPrevPage: false, hasNextPage: false, prevPage: 1, nextPage: 1, totalPages: 1, currentPage: 1 });    
})

app.get("/show-contact/:id",async (req,res)=>{
    const contact = await contactModel.findById(req.params.id);
    res.render('show-contact', { contact })
})

app.get("/add-contact",(req,res)=>{
    res.render('new-contact');
})

app.post("/add-contact",async (req,res)=>{
    await contactModel.create(req.body);
    res.redirect('/');
})

app.get("/update-contact/:id",async (req,res)=>{
    const contact = await contactModel.findById(req.params.id);
    res.render('update-contact', { contact }) 
})

app.post("/update-contact/:id",async (req,res)=>{
    await contactModel.findByIdAndUpdate(req.params.id,req.body);
    res.redirect('/');
})

app.get("/delete-contact/:id",async (req,res)=>{
    const contact = await contactModel.findByIdAndDelete(req.params.id);
    res.redirect('/');
})


app.listen(3000,()=>{
    console.log("application started at port 3000");
})


