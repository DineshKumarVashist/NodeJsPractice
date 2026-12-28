import passport from "passport";
import dotenv from "dotenv";
import GoogleStrategy from "passport-google-oauth20";

dotenv.config();
 
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.CALLBACK_URL
  },
  function(accessToken, refreshToken, profile, cb) {
    console.log(profile)
    return cb(null, profile);
  }
));

passport.serializeUser(function(user, done) {
  done(null, user);
});

passport.deserializeUser(function(user, done) {
    done(null, user);
});

//this functions
export function authCheck(req, res, next){
    if(req.isAuthenticated()) {
      return next()
    }
    res.redirect('/')
}