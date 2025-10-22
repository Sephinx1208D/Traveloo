const Joi = require('joi');

module.exports.listingSchema = Joi.object({
  listings: Joi.object({                         // ✅ changed to "listings" (plural)
    title: Joi.string().required(),
    description: Joi.string().required(),
    price: Joi.number().required().min(0),
    country: Joi.string().required(),
    location: Joi.string().required()
  }).required()
});

module.exports.reviewSchema = Joi.object({
  rating: Joi.number().required().min(1).max(5),
  comment: Joi.string().required(),
}).required();

    //Here we are using Joi the most powerful schema validation api, With it we have made a schema similar to our mongoose schema but here
    //We are using it to validate our inputs and check if everything is accordingly inputted or not, It is much more efficient and hasle free.