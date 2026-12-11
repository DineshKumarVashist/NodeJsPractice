const express = require("express");
const app = express();

//req.params -returns route params
//req.query - returns query params
//req.body - for passing json or form data
//req.cokkies 

app.use(express.json());//to tell that we will use json in request
app.use(express.urlencoded({extended:false}))//to tell express that we can send form data to api 

app.get("/",(req,res)=>{
    res.send("welcome home");
})


app.post("/new-post",(req,res)=>{
    res.send(req.body);
})

app.get("/hostname",(req,res)=>{
    res.send(req.hostname);
})

app.get("/ip-address",(req,res)=>{
    res.send(req.ip);
    //res.send(req.ips); in case we are using multiple servers with load balancer
})

app.get("/method",(req,res)=>{
    res.send(req.method);
})

app.get("/request/check-url",(req,res)=>{
    res.send(req.originalUrl);
})

app.get("/request/path",(req,res)=>{
    res.send(req.path);
})

app.get("/request/check-protocol",(req,res)=>{
    res.send(req.secure);
})

app.get("/request/route",(req,res)=>{
    res.send(req.route);
})

app.get("/request/check-accept",(req,res)=>{
    if(req.accepts("html")){
        res.send("<h1>hello</h1>")
    }
    else if(req.accepts("json")){
        res.json({
            name:"dinesh",
            age:40
        })
    }else if(req.accepts("xml")){
        res.send("<message>welcome to xml data</message>")
    }
    else{
        res.send("Content Type Not Supported");
    }
})

//to check in which format data is sent by post request
app.post("/request/data-format",(req,res)=>{
   if(req.is("application/json")){
    res.send("you sent valid json data");
   }else if(req.is("text/html")){
    res.send("you sent valid html data");
   }else{
    res.status(400).send("not a valid format");
   }
})


app.get("/request/see-headers",(req,res)=>{
    //res.send(req.headers);//will give all headers like host etc
    res.send(req.headers.host);//to see a particular header key in this case host
    //res.send(req.get("host"));//to see a particular header key in this case host
})

app.listen(3000,()=>{
    console.log("application started at port 3000");
})