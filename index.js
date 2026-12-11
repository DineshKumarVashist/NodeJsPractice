const express = require("express");
const app = express();

app.set("view engine","ejs");

//this chapter tells us about response methods
app.get("/",(req,res)=>{
    res.send({
        name:"dinesh",
        age:35
    });
})

app.get("/array",(req,res)=>{
    res.send(["apple","grapes"]);
})

app.get("/jsondata",(req,res)=>{
    const data = [{name:"name 1",age:20},{name:"name 2",age:30}]
    res.json(data);
})


app.get("/user",(req,res)=>{
    res.send("<h1>welcome user page</h1>");
})

app.get("/about",(req,res)=>{
    res.redirect("/user");
})

app.get("/reqirect-with-code",(req,res)=>{
    res.redirect(302,"/user");
})

app.get("/renderuser",(req,res)=>{
    res.render("user");
})

app.get("/download-file",(req,res)=>{
    res.download("./files/sample.pdf","newfile.pdf")
})

app.get("/send-file",(req,res)=>{
    res.sendFile(__dirname +  "/files/sample.pdf")
})

app.get("/end",(req,res)=>{
    res.write("response will end after this");
    res.end();
})

app.get("/send-status",(req,res)=>{
    res.sendStatus(201);//"created","Ok" for 200, "not found" for 404 etc
})

app.get("/status",(req,res)=>{
    res.status(200).send("Ok");
})

app.get("/check-headers",(req,res)=>{
    console.log(res.headersSent);
    res.send("Ok");
    console.log(res.headersSent);
})

app.get("/set-headers",(req,res)=>{
    res.set("custom-hdr","custom-heades-set-by-me")
    res.send("Ok");
    
})


app.listen(3000,()=>{
    console.log("application started at port 3000");
})