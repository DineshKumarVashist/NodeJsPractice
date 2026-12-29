import express from "express";
import puppeteer from "puppeteer";
const app = express();
import {connectDB} from "./config/db.js";
import ejs from 'ejs'
import path from 'node:path';

app.set("view engine","ejs");
//app.set("views","./my-views"); if we want to use any other folder for views templates (.ejs files)
connectDB();


app.get('/pdf-sample1',async (req, res) => {
    try{
       const browser = await puppeteer.launch();
       const page = await browser.newPage();

       const htmlContent = `
         <!DOCTYPE html>
         <html>
           <head>
             <title>PDF Example</title>
             <style>
               body{ font-family:arial; }
               h1{ color:#0066cc; }
             </style>
           </head>
           <body>
              <h1>PDF File Generation</h1>
              <p>This is a PDF generated form HTML in Express.JS</p>
           </body>
         </html>
       `;

       await page.setContent(htmlContent)
       const pdfBuffer = await page.pdf({
         format: 'A4',
         margin: { top:'20px', right:'20px', bottom: '20px', left: '20px'}
       })

       await browser.close();

       res.contentType("application/pdf");
       res.send(pdfBuffer);
    }catch(error){
      console.log(error)
      res.status(500).send('Error generating PDF');
    }
});


app.get('/invoice',async (req, res) => {
    try{
       const browser = await puppeteer.launch();
       const page = await browser.newPage();

       const invoiceData = {
        invoiceNumber : '1234',
        customer: 'Yahu Baba',
        product: 'ExpressJS course',
        price: '99'
       }

        //const htmlContent = await ejs.renderFile(path.resolve('views','invoice.ejs'), invoiceData);
        const __dirname = import.meta.dirname;
        const htmlContent = await ejs.renderFile(path.join(__dirname, 'views','invoice.ejs'), invoiceData);

       await page.setContent(htmlContent, { waitUntil: 'domcontentloaded' })
       const pdfBuffer = await page.pdf({
         format: 'A4',
         margin: { top:'60px', right:'20px', bottom: '40px', left: '20px'},
         printBackground: true,
         displayHeaderFooter: true,
         headerTemplate: `<div style="text-align: center; 
                            font-size: 30px;width:100%;
                            border-bottom: 1px solid #000;paddin-bottom:10px;">
                            My Company
                            </div>`,
         footerTemplate: `<div style="text-align: center; font-size: 10px;width:100%;">
                            Page <span class="pageNumber"></span> of <span class="totalPages"></span>
                          </div>`
       })

       await browser.close();

       res.contentType("application/pdf");
       res.send(pdfBuffer);
    }catch(error){
      console.log(error)
      res.status(500).send('Error generating PDF');
    }
});


//this middleware is a default fallback if no routes matches 
app.use((req,res)=>{
    res.send("<h1>Error 404: Page Not Found</h1>");
})

//if there is any other dynamic non catched error in code 
// then this application level error handler gets executed

app.use((err,req,res,next)=>{
    console.log(err.static);//for developer logging
    res.status(500).send("Something Broke!");
    //next();
})


app.listen(process.env.PORT,()=>{
    console.log("application started at port 3000");
})


