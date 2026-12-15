import express from "express";
const app = express();
import {connectDB} from "./config/db.js";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

connectDB();
app.use('/uploads', express.static(path.join(__dirname,'uploads')))

app.get("/write-file", (req, res, next) => {
    fs.writeFile("./public/sample.txt", "sample text", (err) => {
        if (err) res.status(500).send("falied to write")
        res.send("file saved successfully");
    });
});

app.get("/append-file", (req, res, next) => {
    fs.appendFile("./public/sample.txt", "\n appended text", (err) => {
        if (err) res.status(500).send("falied to append")
        res.send("file saved successfully");
    });
});

app.get("/read-file", (req, res, next) => {
    fs.readFile("./public/sample.txt",(err,data) => {
        if (err) res.status(500).send("falied to read")
        res.setHeader('Content-Type', 'text/plain')
        res.send(data);
    });
});

app.get("/delete-file", (req, res, next) => {
    fs.unlink("./public/sample.txt",(err,data) => {
        if (err) res.status(500).send("falied to delete: "+err.message)       
       res.send("file deleted successfully");
    });
});

// Read a Folder / directory
app.get('/read-folder', (req, res) => {
  fs.readdir('./public', (err, files) =>{
    if(err){
      console.log(err)
      return;
    }    
    files.forEach(file => {
      console.log(file)
    })    
    res.send(`Folder have ${files.length}files`)
  })
})

// File Rename
app.get('/rename-file', (req, res) => {
  fs.rename('./public/sample.txt', './public/new-output.txt',(err) =>{
    if(err){
      return res.status(500).send("Failed to rename file.")
    }
    
    res.send("File renamed Successfully")
  })
});


//stream data

app.get("/stream-file",(req,res)=>{
    const stream = fs.createReadStream("./public/new-output.txt");
    stream.on("open",()=>{
        stream.pipe(res);
    })
    stream.on("error",()=>{
       res.status(500).send("File not found or error reading file.")
    })
})

// Create Folder
app.get('/create-folder', (req, res) => {
  fs.mkdir('./public/myFolder',(err) =>{
      if(err){
        return res.status(500).send("Error creating folder.")
      }
      
      res.send("Folder created Successfully")
  })
});

// Rename Folder
app.get('/rename-folder', (req, res) => {
  fs.rename('./public/myFolder', './public/renamedFolder',(err) =>{
      if(err){
        return res.status(500).send("Error renaming folder.", err)
      }
      
      res.send("Folder renamed Successfully")
  })
});

// Delete Folder
app.get('/delete-folder', (req, res) => {
  fs.rmdir('./public/renamedFolder', (err) =>{
      if(err){
        return res.status(500).send("Error deleting folder.", err)
      }
      
      res.send("Folder deleted Successfully")
  })
});

// Read PDF File 
app.get('/read-pdf', (req, res) => {
  fs.readFile('./public/data.pdf', (err, data) =>{
      if(err){
        return res.status(500).send("PDF not found.", err)
      }
      
      res.setHeader('Content-Type', 'application/pdf')
      res.send(data)
  })
});

// Read JSON File 
app.get('/read-json', (req, res) => {
  fs.readFile('./public/data.json', (err, data) =>{
      if(err){
        return res.status(500).send("JSON not found.", err)
      }
      
      res.setHeader('Content-Type', 'application/json')
      res.send(data)
  })
});

// Write JSON file 
app.get('/write-json', (req, res) => {
  const filePath = './public/data.json'
  const data = { name:'Salman Khan', email: 'salman@email.com', age: 25 }

  fs.writeFile(filePath, JSON.stringify(data),(err) =>{
      if(err){
        return res.status(500).send("Failed to write JSON file.", err)
      }
      
      res.send('JSON File written successfully')
  })
});

// Write JSON file and keep existing data
app.get('/append-json', (req, res) => {
  const filePath = './public/data.json'
  const newData = { name:'Yahu Baba', email: 'yb@email.com', age: 23 }

  fs.readFile(filePath, (err, data) =>{
      if(err){
        return res.status(500).send("Failed to read JSON file.", err)
      }

      let jsonData;
      jsonData = JSON.parse(data)
      
      if(!Array.isArray(jsonData)){
        jsonData = [jsonData]
      }

      jsonData.push(newData)

      fs.writeFile(filePath, JSON.stringify(jsonData),(err) =>{
          if(err){
            return res.status(500).send("Failed to write JSON file.", err)
          }
          
          res.send('JSON File appended successfully')
      })
  })

});

// Read image file
app.get('/read-image', (req, res) => {
  fs.readFile('./public/image.jpg', (err, data) =>{
      if(err){
        return res.status(500).send("Image not found.", err)
      }
      
      res.setHeader('Content-Type', 'image/jpeg')
      res.send(data)
  })
});

// Read video file
app.get('/read-video', (req, res) => {
  fs.readFile('./public/earth.mp4', (err, data) =>{
      if(err){
        return res.status(500).send("Video not found.", err)
      }
      
      res.setHeader('Content-Type', 'video/mp4')
      res.send(data)
  })
});

// Getting information for a file
app.get('/file-info', (req, res) => {
   fs.stat('./public/data.pdf', (err, stats) =>{
      if(err){
        return res.status(500).send("File not found.", err)
      }
      
      res.send(stats.size + 'bytes')
      console.log("File : " + stats.isFile())
      console.log("Folder : " + stats.isDirectory())
  })
}); 

// check if file exists
app.get('/file-exists', (req, res) => {
  fs.access('./public/data.pdf', (err) =>{
      if(err){
        res.send("File does not exist")
      }
      
      res.send("File Exists")
  })
});


app.use((err,req,res,next)=>{
    console.log(err.stack);//for developer logging
    res.status(500).send("Something Broke!",err.msg);
    next();
})


app.listen(process.env.PORT,()=>{
    console.log("application started at port 3000");
})


