const express = require("express");
const app = express();



app.get("/",(req,res)=>{
    res.send("<h1>hi welcome to node js</h1>");
})

app.listen(3000,()=>{
    console.log("application started at port 3000");
})