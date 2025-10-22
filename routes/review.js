const express = require("express");
const router = express.Router({mergeParams: true});        //So when were were writing new reviews it was giving error as the id from the listing was not being passed correctly, to avoid it we merged the params using {mergeParams: true}

const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");         //Here we have required the wrapAsyanc function from the util folder
const expressError = require("../utils/expressError.js");   //Here we are reuiring the expresserror file which has the status, message code in it.
const {reviewSchema} = require("../Schema.js");          //This is the Joi validation review schema
const review = require("../models/reviews.js");       // Importing the Review model
const { isLoggedIn } = require("../middleware.js");

const validateReview = (req,res,next,err) => {          //This is for Review Schema    //Here when we have used Joi for our schema validation, when the user inputs the listings values it will go through the joi schema function and if not valid throws up error now we will pass this as a parameter in create and update routes!
    let { error } = reviewSchema.validate(req.body);
    if(error){
        throw new expressError(400,error.message);
    } else {
        next();
    }
};

const reviewController = require("../controller/reviews.js");  //Here we are requiring the review controller file

//REVIEW ROUTE - 8 

// Post Route for Reviews

router.post("/",isLoggedIn, validateReview, wrapAsync(reviewController.postReview));

//Delete route for review deletion

router.delete("/:reviewId",isLoggedIn,wrapAsync(reviewController.deleteReview));

module.exports = router;