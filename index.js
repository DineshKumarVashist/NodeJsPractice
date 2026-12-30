import express from "express";
const app = express();
import ejs from 'ejs'
import path from 'node:path';
import multer from 'multer';
import XLSX from 'xlsx';

app.set("view engine","ejs");
//app.set("views","./my-views"); if we want to use any other folder for views templates (.ejs files)


//const multerUpload = new multer({dest: 'uploads/'});
const multerUpload = multer({ dest: 'uploads/' });

app.get('/',async (req, res) => {
  res.render('uploadExcel')
});

app.post('/upload-excel',multerUpload.single('excelFile'),async (req, res) => {
   const __dirname = import.meta.dirname;
  const filePath = path.join(__dirname,"uploads",req.file.filename);
  const workBook = XLSX.readFile(filePath);
  const workSheet = workBook.Sheets[workBook.SheetNames[0]];
  const jsonData = XLSX.utils.sheet_to_json(workSheet);
  //const htmlData = XLSX.utils.sheet_to_html(workSheet);
  console.log(jsonData)

  res.send({data:jsonData});
  //res.send(htmlData);
  //res.type('html').send(htmlData);
});

// Export Excel File
app.get('/export-excel', (req, res) => {
  const data = [
    { Name: "John", Age: 30, City: "New York" },
    { Name: "Jane", Age: 25, City: "London" },
    { Name: "Bob", Age: 40, City: "Paris" }
  ]

  const worksheet= XLSX.utils.json_to_sheet(data);
  
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
  
  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'buffer' });

  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition', 'attachment; filename=data.xlsx');
  res.send(excelBuffer)
  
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


