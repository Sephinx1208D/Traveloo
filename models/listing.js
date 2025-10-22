const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./reviews.js"); // Importing the Review model


const listingSchema = new Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true,
        maxLength:200
    },
    image:{
        url:String,
        filename:String
    },
    price:{
        type:Number,
        required:true
    },
    location:{
        type:String,
        required:true
    },
    country:{
        type:String,
        required:true
    },
    reviews:[{
        type: mongoose.Schema.Types.ObjectId,               // Here we have referenced the Review model, as every listing will posses a review space so we will store each review's ID to individual listings in a array ans it follows (1 to n) relationship.
        ref: "Review"
    }],
    owner:{
        type:mongoose.Schema.Types.ObjectId,                        // Here we are referencing the User model, as every listing will be associated with a user (the owner).
        ref: "User"
    }
});

listingSchema.post("findOneAndDelete", async (listing) => {
    if(listing) {
        await Review.deleteMany({ _id: { $in: listing.reviews } });         //So whenever we were deleting any review all the refernce of it and stuff were getting deleted now, but if we delete a listing the review were still present inside the db. So to over come that we have created a deletion middleware, So whenever we click delete over a listing its data is passed through this middle and its corresponding reviews are also deleted!
    }

});

const Listing = mongoose.model("Listing",listingSchema);

module.exports = Listing;

