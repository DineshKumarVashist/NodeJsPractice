import express from "express";
const app = express();
import mysql from 'mysql2';


app.use(express.urlencoded({extended : false}))
//this is used to send form data to api
app.use(express.json())
const db = mysql.createConnection({
    host : "localhost",
    user : "root",
    password : "",
    database : "test"
})

db.connect(err=>{
  if(err){
    console.log(err);
    return;
  }
  console.log('databse connected')
})

app.get('/students',(req,res)=>{
  db.query("select * from student",(err,rows)=>{
    if(err){
      return res.status(500).send({message : 'error getting student records'})
    }
    res.json({data: rows});
  })
})


app.post('/students',(req,res)=>{
  const {first_name , last_name } = req.body;
  const insertQuery = `insert into student(first_name,last_name) values (?,?)`;

  db.query(insertQuery, [first_name,last_name],(err,result)=>{
    if(err)
    {
      console.log(err);
      return res.status(500).send({message : 'error inserting record'})
    }
    res.send({
      message : 'student record created with id ' + result.insertId
    })
  })
})

//read single data
app.get('/students/:id',(req,res)=>{
  const singleStudent = 'select * from student where id = ?';
  const  studentId = req.params.id;
  db.query(singleStudent,[studentId],(err,result)=>{
    if(err){
      return res.status(500).send({message : 'error getting student record'})
    }
    if(result.length ===0)
      return res.status(404).send({message : 'contact not found'})
    res.json({data: result[0],raq:result});
  })
})

//update single data
app.put('/students/:id',(req,res)=>{
  const {first_name , last_name} = req.body;
  const singleStudent = 'update student set first_name = ?,last_name = ? where id = ?';
  const  studentId = req.params.id;
  db.query(singleStudent,[first_name,last_name,studentId],(err,result)=>{
    if(err){
      return res.status(500).send({message : 'error updating student record'})
    }
    if(result.affectedRows ===0)
      return res.status(404).send({message : 'contact not found'})
    res.json({
      message : 'contact updated',
      data: result
    });
  })
})


//delete single data
app.delete('/students/:id',(req,res)=>{
  const singleStudent = 'delete from student where id = ?';
  const  studentId = req.params.id;
  db.query(singleStudent,[studentId],(err,result)=>{
    if(err){
      return res.status(500).send({message : 'error deleting student record'})
    }
    if(result.length ===0)
      return res.status(404).send({message : 'contact not found'})
    res.json({data: result});
  })
})


//this middleware is a default fallback if no routes matches 
app.use((req,res)=>{
    res.send("<h1>Error 404: Page Not Found</h1>");
})

//if there is any other dynamic non catched error in code 
// then this application level error handler gets executed

app.use((err,req,res,next)=>{
    console.log(err.stack);//for developer logging
    res.status(500).send("Something Broke!");
    //next();
})


app.listen(3000,()=>{
    console.log("application started at port 3000");
})


