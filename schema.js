const joi = require("joi");

module.exports.listingSchema = joi.object({
  listing: joi.object({
    title: joi.string().required(),
    description: joi.string().required(),
    location: joi.string().required(),
    country: joi.string().required(),
    price: joi.number().required().min(0),
    image: joi
      .object({
        filename: joi.string().optional(),
        url: joi.string().uri().required(), // Validate URL format for the `url` field
      })
      .optional()
      .allow("", null), // Allow empty string or null as a valid value for the image field
  }).required(),
});

module.exports.reviewSchema = joi.object({
  review: joi.object({
    rating: joi.number().required().min(1).max(5),
    comment: joi.string().required(),
  }).required(),
});









// const joi = require('joi');

//  module.exports.listingSchema = joi.object({
//    listing : joi.object({
//     title: joi.string().required(),
//     description: joi.string().required(),
//     location: joi.string().required(),
//     country: joi.string().required(),
//     price:   joi.number().required().min(0),
//     image: joi.string().allow("" , null),
//    }).required()
// }) ;

// module.exports.reviewSchema = joi.object({
//    review: joi.object({
//      rating: joi.number().required().min(1).max(5),
//      comment: joi.string().required(),
//    }).required(),
// });