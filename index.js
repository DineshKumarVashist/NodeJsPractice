import express from "express";
import sequelize from "./config/db.js";
import Contact from "./config/models/contact.js";
const app = express();
import mysql from 'mysql2';

sequelize.sync()
.then(()=>{ console.log('Database and tables are synched')})
.catch((err)=>{ console.log('error synching db ', err)})


app.use(express.urlencoded({extended : false}))
//this is used to send form data to api
app.use(express.json())
//if we send raw json data 

//read all contacts
app.get('/contacts',async (req,res)=>{
  try{
    const allContacts = await Contact.findAll();
    res.json(allContacts);
  }
  catch(err){
    res.status(500).json({error: err.message})
  }
})

//read a single  contact
app.get('/contacts/:id',async (req,res)=>{
  try{
     const contact = await Contact.findByPk(req.params.id);
     if(!contact)
      return res.status(404).json({error : 'contact not found'})
     res.json(contact);
  }
  catch(err){
    res.status(500).json({error: err.message})
  }
})

//create a new contact
app.post('/contacts',async (req,res)=>{
  try{
    const newContact = await Contact.create(req.body);
    res.json({message: 'contact created' , contact : newContact})
  }
  catch(err){
    res.status(500).json({error: err.message})
  }
})


//update a contact by id
app.put('/contacts/:id',async (req,res)=>{
  try{
    const contact = Contact.findByPk(req.params.id);
    if(!contact)
      return res.status(404).json({error: 'contact with id ' + req.params.id +' not found'})
   const updatedContact = await Contact.update(req.body,{where: {id : req.params.id}});
   res.json(updatedContact);

  }
  catch(err){
    res.status(500).json({error: err.message})
  }
})


//delete a contact by id
app.delete('/contacts/:id',async (req,res)=>{
  try{
 const contact = await Contact.findByPk(req.params.id);
    if(!contact)
      return res.status(404).json({error: 'contact with id ' + req.params.id +' not found'})
   await contact.destroy();
   res.json({message :  'contact deleted'});
  }
  catch(err){
    res.status(500).json({error: err.message})
  }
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


