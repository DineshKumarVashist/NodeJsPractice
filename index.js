import express from "express";
import session from "express-session";
import passport from "passport";
const app = express();
import {connectDB} from "./config/db.js";
import auth from "./middleware/auth.js";
import { authCheck } from "./middleware/google_auth.js";
app.use(express.urlencoded({"extended":false}))
app.use(express.json());
connectDB();

// Session Setup
app.use(session({
  secret: 'mysecret',
  resave: false,
  saveUninitialized: true,
}))

//for using passport package for OAuth we need to call middleware initialize()
app.use(passport.initialize())
//we need to call session() middleware provided by passport package
app.use(passport.session())

//this is the root url when loaded shows an anchor tag asking user to login using google
//once user clicks on this he will be redirected to :root/auth/google where google will try to authenticate user
app.get('/', (req, res) => {
  res.send('<a href="/auth/google">Login with Google</a>')
});

//this is the url when activated google OAuth will take place 
app.get('/auth/google', passport.authenticate(
    'google', 
    { scope: ['profile', 'email'] }
));

//this is the url which is activated after OAuth from google is done either with success or failure
app.get('/auth/google/callback', passport.authenticate('google', 
    { 
      failureRedirect: '/', // if google authentication fails it will redirect to root application
      successRedirect: '/profile' // if success user will be redirected to /profile route
    }
));

 app.get('/profile',authCheck,(req, res) =>{
    res.send(`<h1>Welcome ${req.user.displayName} </h1>
              <img src="${req.user.photos[0].value}" />
              <a href='/logout'>Logout</a>
      `)  
  })

  app.get('/logout',(req, res) =>{ 
    req.logout(()=>{
      res.redirect('/')
    })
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


