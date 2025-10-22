if(process.env.NODE_ENV != "production"){
    require("dotenv").config();
}

const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const methodOverride = require("method-override");         //It is for PUT method
const ejsMate = require("ejs-mate");                       // here we are requiring ejs-mate for more functional templating
const expressError = require("./utils/expressError.js");   //Here we are reuiring the expresserror file which has the status, message code in it.
const session = require("express-session");                //Express sessions are used for passsing cookies 
const flash = require("connect-flash");                    //Flash is used to display the success or error messages which once displayed does not gets displayed again.
const passport = require("passport");                        //We are requiring passport for user authentication
const LocalStrategy = require("passport-local");     //We are requiring passport-local for user authentication
const User = require("./models/user.js");                   //We are requiring the user model that we have created for implementing authentification with passport.js


const listingRouter = require("./routes/listing.js");   //Here we are requiring the listing routes that we have created in the router folder
const reviewRouter = require("./routes/review.js");   //Here we are requiring the review routes that we have created in the router folder
const userRouter = require("./routes/user.js");     //Here we are requiring the user routes that we have created in the routes folder

const MongoStore = require("connect-mongo");   //We are requiring connect-mongo to store the session in the database instead of memory for better security.

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.urlencoded({extended:true}));        //It is used to parse the data that is being passed.

app.use(methodOverride("_method"));    // we are app.use() ing the override property for PUT rerquests for listing updation

app.engine("ejs",ejsMate);

app.use(express.static(path.join(__dirname,"/public")));  // By stating this only we can use the styling or any functionality that we write inside the static files inside the public folder.

const MongoAtlasUrl = process.env.ATLASDB_URL;    

async function main(){
    await mongoose.connect(MongoAtlasUrl);
}

main().then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err);
});


const store = MongoStore.create({              //Here we are creating a new MongoStore to store the session in the database
    mongoUrl: MongoAtlasUrl,
    crypto: {
        secret: process.env.SECRET
  },
    touchAfter: 24 * 3600 // time period in seconds
});


const sessionOptions = {   
    store,                         //Express - Session
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        httpOnly: true
    }
};


store.on("error", (e)=>{
    console.log("MONGO SESSION STORE ERROR", e);
});


app.use(session(sessionOptions));           //We have initialized session and flash
app.use(flash());

app.use(passport.initialize());                                           //Here we have initialized passport
app.use(passport.session());                                              //Here we have initialized passport session
passport.use(new LocalStrategy(User.authenticate()));            //Here we have implemented local strategy for user authentication
passport.serializeUser(User.serializeUser());                    //Here we have implemented serializeUser for passport
passport.deserializeUser(User.deserializeUser());                //Here we have implemented deserializeUser for passport

       

app.use((req, res, next) => {
    res.locals.success = req.flash("success");  // Flash messages for success
    res.locals.error = req.flash("error");  // Flash messages for error handling
    res.locals.currentUser = req.user;   //Here we are setting the current user to res.locals so that we can access it in all the ejs files and show different navbar options when user is logged in or not.
    next();
});




app.use("/listings",listingRouter);   //Here we are using the listing routes that we have created in the router folder

app.use("/listings/:id/reviews",reviewRouter);   //Here we are using the review routes that we have created in the router folder

app.use("/",userRouter);    //Here we are using the user routes that we have created in the router folder   




app.use((req, res, next) => {
    next(new expressError(404, "Page not Found!"));
});

// General error handler (MUST be the last middleware)
app.use((err, req, res, next)=>{
    let{statusCode=500,message="Something went Wrong!"} = err;
    res.render("error.ejs",{err});
});

app.listen("8080",()=>{
    console.log("The server is listening at port 8080");
});

