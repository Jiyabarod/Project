  const Listing = require("./models/listing");
  const Review = require("./models/review");
  const ExpressError = require("./utils/ExpressError.js");
  const { listingSchema } = require("./schema.js");
  const {  reviewSchema } = require("./schema.js");

module.exports.isLoggedIn = (req , res , next ) => {
    if(!req.isAuthenticated()){
       //redirectUrl save 
       req.session.redirectUrl = req.originalUrl ;
        req.flash("error" ,  "you must be logged in to create listing!");
        return  res.redirect("/login");
      }
      next();
};


module.exports.saveRedirectUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
   res.locals.redirectUrl = req.session.redirectUrl;
  }
  next();
};

module.exports.isOwner = async (req, res, next) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);

  if (!listing) {
    req.flash("error", "Listing not found!");
    return res.redirect("/listings");
  }

  // Use res.locals.currUser instead of the undefined currUser
  if (!listing.owner._id.equals(res.locals.currUser._id)) {
    req.flash("error", "You are not the owner of this listing");
    return res.redirect(`/listings/${id}`);
  }

  next();
};


//  module.exports.isOwner =async (req , res , next) => {
//   let { id } = req.params;
//   let listing = await Listing.findById(id);
//   if(!currUser && listing.owner._id.equals(res.locals.currUser._id)) {
//      req.flash("error" , "you are not the owner of this listing ");
//     return  res.redirect(`/listings/${id}`);
//   }
//   next();
//  };

 module.exports.validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body);
  if (error) {
    const errMsg = error.details.map((el) => el.message).join(", ");
    return next(new ExpressError(400, errMsg)); 
  } else {
    next();
  }
};

module.exports.validateReview = (req, res, next) => {
  let { error } = reviewSchema.validate(req.body);
  if (error) {
    const errMsg = error.details.map((el) => el.message).join(", ");
    return next(new ExpressError(400, errMsg)); // Pass error to next()
  } else {
    next();
  }
};


module.exports.isReviewAuthor = async (req, res, next) => {
  const { reviewId } = req.params;  
  
  try {
    // Find the review by its ID
    const review = await Review.findById(reviewId).populate('author');

    if (!review) {
      req.flash('error', 'Review not found');
      return res.redirect(`/listings/${req.params.id}`);
    }
    if (!review.author.equals(res.locals.currUser._id)) {
      req.flash("error", "You are not the owner of this review");
      return res.redirect(`/listings/${req.params.id}`);
    }

    next();  
  } catch (err) {
    console.error(err);
    req.flash('error', 'Something went wrong');
    return res.redirect(`/listings/${req.params.id}`);
  }
};




