//MVC - Models, Views, Controllers

const Listing = require("../models/listing.js");

module.exports.index = async (req,res)=>{
    const allListings = await Listing.find({});
    res.render("listings/index.ejs",{ allListings });
};

module.exports.renderNewForm = (req,res)=>{              //Keeping the new route over show route beacuse it causes error when you write code after a dynamic route
    res.render("listings/new.ejs");
};




module.exports.createListing = async (req,res,next)=>{          //Here we have implemented the wrap async function     //We also passed the validateListing for schema validation it is a middleware.
        let url = req.file.path;
        let filename = req.file.filename;

        const newListing = new Listing(req.body.listings);    
        newListing.owner = req.user._id;                      // Assign the logged-in user's ID as the owner
        newListing.image = { url, filename };                  // Assign the image URL and filename to the listing
        await newListing.save();

        req.flash("success", "Successfully created a new listing!");          //We have stated the flash messsage on condition "success"
        res.redirect("/listings");
};

module.exports.showListing = async (req,res)=>{
    const {id} = req.params;
    const listing = await Listing.findById(id).populate({path:"reviews", populate:{path:"author"}}).populate("owner");          //Here we are using the populate function as we want to not only the object id's of each reviews but the whole info therefore we implement nested populate fucntion, if we observe we have the reviews and we also want the author of each reviews and also the owner of the listing.
    if (!listing) {
        req.flash("error", "Listing not found");                     //Here we are implementing flash messages for error handling which is present in includes/flash.ejs
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs",{listing});
};


module.exports.editListing = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);

  if (!listing) {
    req.flash("error", "Listing not found");
    return res.redirect("/listings");
  }

  // Handle case where image might be missing
  let OriginalImageUrl = null;
  if (listing.image && listing.image.url) {
    // Reduce size for preview (Cloudinary trick)
    OriginalImageUrl = listing.image.url.replace("upload/", "upload/w_300/");
  }

  res.render("listings/edit.ejs", { listing, OriginalImageUrl });
};



module.exports.updateListing = async(req,res)=>{
    console.log("BODY:", req.body);

   const { id } = req.params;
   let listingdata = await Listing.findByIdAndUpdate(id,{...req.body.listings});   // over here req.body is the collections inputs that we have given, now when we inputed new values by editing the listings we have

   if(typeof req.file !== "undefined"){      // Check if a file was uploaded and if uploaded then it will progress to the further steps
    let url = req.file.path;                     // Get the URL of the uploaded file
    let filename = req.file.filename;             // Get the filename of the uploaded file

    listingdata.image = { url, filename };                  // Assign the image URL and filename to the image object present inside listing
    await listingdata.save();
   }
   
   req.flash("success", "Successfully updated the listing!");
   res.redirect("/listings");
};


module.exports.deleteListing = async (req,res)=>{
   const { id } = req.params;
   const deletelisting = await Listing.findByIdAndDelete(id);
   req.flash("success", "Successfully deleted the listing!");
   console.log(deletelisting);
   res.redirect("/listings");
};