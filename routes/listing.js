const express = require('express');
const router = express.Router();

const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");             //Here we have required the wrapAsyanc function from the util folder
const expressError = require("../utils/expressError.js");       //Here we are reuiring the expresserror file which has the status, message code in it.
const {listingSchema} = require("../Schema.js");                //This is the Joi validation listing schema
const { isLoggedIn, isOwner } = require("../middleware.js");    //Here we are requiring the middleware file that we have created for checking if the user is logged in or not ans pasing this middleware in all routes wherever required.

const multer  = require('multer');                              //Here we have required multer which is an multipart form data handler available on npm 
const {storage} = require("../cloudConfig.js");                 //Here we have reauired the storage which is the place where we are gonna save our form files on cloudinary
const upload = multer({ storage });                             //Here we have created a multer instance with the cloudinary storage by which we can upload files directly to cloudinary

const validateListing = (req,res,next) => {             //This is for Listing Schema    //Here when we have used Joi for our schema validation, when the user inputs the listings values it will go through the joi schema function and if not valid throws up error now we will pass this as a parameter in create and update routes!
    let { error } = listingSchema.validate(req.body);
    if(error){
        throw new expressError(400,error.message);
    } else {
        next();
    }
};

const listingController = require("../controller/listings.js");




router.route("/")                                   //Here we used router.route() property as it helps to minimize our code when we have multiple routes for the same path
.get(wrapAsync(listingController.index))                                         //INDEX ROUTE - 1
.post(isLoggedIn,upload.single('listings[image]'), validateListing, wrapAsync(listingController.createListing));   //CREATE ROUTE - 4


//NEW ROUTE - 3 

router.get("/new",isLoggedIn, listingController.renderNewForm);


router.route("/:id")
.get(wrapAsync(listingController.showListing))                                          //SHOW ROUTE - 2
.put(isLoggedIn,isOwner,upload.single('listings[image]'),validateListing, wrapAsync(listingController.updateListing));   //UPDATE ROUTE - 6


//EDIT ROUTE - 5

router.get("/:id/edit", isLoggedIn,isOwner,upload.single('listings[image]'),wrapAsync(listingController.editListing));


//DELETE ROUTE - 7

router.delete("/:id",isLoggedIn,isOwner, wrapAsync(listingController.deleteListing));


module.exports = router;





//Without using router.route
/*
INDEX ROUTE - 1 
 router.get("/",wrapAsync(listingController.index));
CREATE ROUTE - 4
 router.post("/",isLoggedIn,validateListing, wrapAsync(listingController.createListing));
 SHOW ROUTE - 2 
 router.get("/:id", wrapAsync(listingController.showListing));
 UPDATE ROUTE - 6
 router.put("/:id",isLoggedIn,isOwner,validateListing, wrapAsync(listingController.updateListing));
*/