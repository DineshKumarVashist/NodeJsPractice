import express from "express";
const app = express();
import {connectDB} from "./config/db.js";
import studentRouter from "./routes/student.routes.js"
import contactsRouter from "./routes/contacts.routes.js"
import cors  from "cors";
import path from "path";
import { fileURLToPath } from "url";
import auth from "./middleware/auth.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.urlencoded({"extended":false}))
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: false }))

connectDB();

app.use('/uploads', express.static(path.join(__dirname,'uploads')))
app.use("/api/user",contactsRouter);

app.use(auth);
app.use("/api/student",studentRouter);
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


