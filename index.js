import express from "express";
const app = express();

app.set("view engine","ejs");
app.use(express.urlencoded({"extended":false}))
app.use(express.static("./public"));
//app.set("views","./my-views"); if we want to use any other folder for views templates (.ejs files)


app.get("/",(req,res)=>{
    res.send("home page");
    
})

app.get("/about",(req,res)=>{
    let items = ["apple","mango","grapes"];
    let users = [{name:"dinesh",age:30,city :"delhi"},
        {name:"deepak",age:40,city :"sonepat"},
        {name:"akhil",age:31,city :"mumbai"}
    ]
    res.render("about",{title:"About Page From EJS",message:null,items,users});
})

app.get("/form",(req,res)=>{
    res.render("form",{message:null,title:"user form"});
})

app.post("/submit",(req,res)=>{
    console.log(req.body);
    const name = req.body.myname;
    //res.send(`you have submitted the name as ${name}`);
    const msg = `you have submitted the name as ${name}`
    res.render("form",{message: msg,title:"user form"});
})

app.get("/submit",(req,res)=>{
    const name = req.query.myname;
    res.send(`you have submitted the name as ${name}`);
})


app.listen(3000,()=>{
    console.log("application started at port 3000");
})