//MVC - Models, Views, Controllers
const Listing = require("../models/listing.js");
const review = require("../models/reviews.js");

module.exports.postReview = async (req,res)=>{
    let listing = await Listing.findById(req.params.id);   //Here we are finding the listing by the id that we got from the params

    if (!listing) {
        throw new expressError(404, "Listing not found");
    }

    let newReview = new review(req.body.review);  // Here we are creating a new review object with the data from the request body
    newReview.author = req.user._id;        //Here we are associating the review with the currently logged in user by setting the author field of the review to the user's ID

    await newReview.save();
    listing.reviews.push(newReview);                //We already have a review array in the listing.js and we are pushing the review that we got from the individual to the array
    await listing.save();
    req.flash("success", "Successfully created a new review!");
    res.redirect(`/listings/${listing._id}`);
};


module.exports.deleteReview = async (req,res)=>{
   const { id,reviewId } = req.params;
   const deletelisting = await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}});          //By using this $pull operator we fetch the refernce of review from the revirew array present inside every listing and delete it. then in the next step we delete the review itself
   await review.findByIdAndDelete(reviewId);
   req.flash("success", "Successfully deleted the review!");
   res.redirect(`/listings/${id}`);
};