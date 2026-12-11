const express = require("express");
const app = express();



app.get("/",(req,res)=>{
    res.send("<h1>hi welcome to node js</h1>");
})

app.get("/about",(req,res)=>{
    res.send("<h1>hi welcome to about us page</h1>");
})

app.get("/about/user",(req,res)=>{
    res.send("<h1>hi welcome to user page</h1>");
})

app.get("/about/user/:userid",(req,res)=>{
    res.send(req.params);
})

app.get("/about/user/:userid/book/:bookid",(req,res)=>{
    res.send("user id sent by you is"+req.params.userid);
})

app.get("/about/user/:userid/:bookid",(req,res)=>{
    res.send("book  id sent by you is"+req.params.bookid);
})

app.get("/search",(req,res)=>{
    const name = req.query.name;
    const age = req.query.age;
    res.send(`you have entered name as ${name} and age as ${age}`);
})

app.listen(3000,()=>{
    console.log("application started at port 3000");
})