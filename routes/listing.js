const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const {isLoggedIn, isOwner, validateListing} = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer = require("multer");
const {storage} = require("../cloudconfig.js");
const upload = multer({storage});


router
.route("/")
.get(wrapAsync(listingController.index))
.post(
    isLoggedIn,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.createListing)
);
// NEW
router.get("/new",isLoggedIn, listingController.renderNewform);


router
.route("/:id")
.get(
     wrapAsync(listingController.showListing)
)
.put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.updateListing)
)
.delete( 
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.destroyListing)
);




// EDIT
router.get("/:id/edit",
    isLoggedIn, 
    isOwner,
    wrapAsync(listingController.renderEditForm)
);


router.get("/", wrapAsync(async (req, res) => {
    let { search } = req.query;

    let allListings;

    if (search) {
        allListings = await Listing.find({
            title: { $regex: search, $options: "i" } // case-insensitive
        });
    } else {
        allListings = await Listing.find({});
    }

    res.render("listings/index.ejs", { allListings });
}));





module.exports = router;
