//MVC - Models, Views, Controllers

const User = require("../models/user.js");  

//Signup
module.exports.renderSignup = (req, res) => {
    res.render("users/signup.ejs");
};

module.exports.postSignup = async(req,res)=>{

    try{
        let {username, email, password, confirmpassword} = req.body;
            if(password !== confirmpassword) {
            req.flash("error", "Passwords do not match");
            return res.redirect("/signup");
        }
        const checkUser = new User({email,username});
        const data = await User.register(checkUser,password);   //Here we are registering a new user with the username and password which gets automatically saved to the database as register is a static function.
        
        req.login(data,(err)=>{
            if(err){
                return next(err);
            } else {
                req.flash("success", "Successfully registered! Welcome to Traveloo!");
                res.redirect("/listings");
            }
        })

     } catch (error) {
        req.flash("error", error.message);
        res.redirect("/signup");
     }
    
};


//Login
module.exports.renderLogin = (req,res)=>{
    res.render("users/login.ejs");
};

module.exports.postLogin = async(req,res)=>{
      req.flash("success", "Welcome to Traveloo! You are Succesfully logged in");
      let redirectUrl = res.locals.redirectUrl || "/listings";              //if we are in a specific path it will get stored inside the req.locals.redirectUrl which after we have login will get redirected to that path,  But if we login from the /listing page which is the default route then it will show "Page not found" so we will also do || "/listings"
      res.redirect(redirectUrl);
};

//Logout
module.exports.logout = (req,res,next)=>{
    req.logout((err)=>{
        if(err){
           return next(err);
        }
        req.flash("success","You have successfully logged out! Bye Bye");
        res.redirect("/login");
    });
};