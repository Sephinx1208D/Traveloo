const Listing = require("./models/listing.js");


module.exports.isLoggedIn = (req,res,next) => {
    if(!req.isAuthenticated()){              //We use isAuthenticated to check if the user is logged in

        req.session.redirectUrl = req.originalUrl;                //So here we are saving the original URL the user was trying to access and saving the path data inside 
        req.flash("error", "You must be logged in to create a listing");
        return res.redirect("/login");
    }
    next();
};


module.exports.saveRedirectUrl = (req,res,next) => {
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;          //So here we are saving the original URL the user was trying to access and saving the path data inside
    }
    next();
};


module.exports.isOwner = async (req,res,next) => {
    let {id} = req.params;
    let listing = await Listing.findById(id);
    if(!listing.owner.equals(res.locals.currentUser._id)){          //Here we are checking if the logged in user is the owner of the listing or not
        req.flash("error", "You do not have permission to do that");
        return res.redirect(`/listings/${id}`);
    };
   next();
};