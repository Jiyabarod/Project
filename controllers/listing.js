const Listing = require("../models/listing");

module.exports.index = async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
  };

  module.exports.renderNewForm =   (req, res) => {
    res.render("listings/new.ejs");
  };

  module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id)
      .populate({
        path: "reviews", 
        populate: {
          path: "author", 
          model: "User",  
        },
      })
      .populate("owner"); 
    if (!listing) {
      req.flash("error", "Listing you requested for does not exist");
      return res.redirect("/listing");
    }
    res.render("listings/show.ejs", { listing });
  };

  module.exports.createListing = async (req, res, next) => {
    let url = req.file.path;
    let filename = req.file.filename;

    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id ;
    newListing.image = {url, filename };
    await newListing.save();
    req.flash("success" , "New Listing Created");
    res.redirect("/listings");
  };
   

  module.exports.renderEditForm = async (req, res) => {
      let { id } = req.params;
      const listing = await Listing.findById(id);
      if(!listing) {
        req.flash("error", "Listing you requested for does not exist");
       res.redirect("/listing");
      }

      let originalImageUrl= listing.image.url;
      originalImageUrl = originalImageUrl.replace("/upload" , "/upload/w_250");
      res.render("listings/edit.ejs", { listing , originalImageUrl });
    };

    module.exports.updateListing = async (req, res) => {
        if (!req.body.listing) {
          throw new ExpressError(400, "Send valid data for listing");
        }
        let { id } = req.params;
        await Listing.findByIdAndUpdate(id, { ...req.body.listing });

        if(typeof req.file !=="undefined" ){
        let url = req.file.path;
        let filename = req.file.filename;
        Listing.image = {url, filename };
        await listing.save();
        }
        let listing = req.flash("success" , "Listing Updated");
        res.redirect(`/listings/${id}`);
       };

     
      module.exports.destroyListing = async (req, res, next) => {
        try {
            const { id } = req.params;  // Extract the ID from the URL
            const deletedListing = await Listing.findByIdAndDelete(id);  // Delete the listing from the database
    
            // Check if the listing was found and deleted
            if (!deletedListing) {
                req.flash("error", "Listing not found");
                return res.redirect("/listings");  // Redirect if the listing is not found
            }
    
            req.flash("success", "Listing deleted successfully");
            res.redirect("/listings");  // Redirect to the listings page after deletion
        } catch (err) {
            console.error(err);  // Log the error to the console
            next(err);  // Pass the error to the next middleware (error handler)
        }
    };
    