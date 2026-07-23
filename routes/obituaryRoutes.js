const express = require("express");
const router = express.Router();

const obituaryController = require("../controllers/obituaryController");

// Home
router.get("/", (req, res) => {
    res.render("obituary_form");
});

// Create
router.post("/submit_obituary", obituaryController.submitObituary);

// Read All
router.get("/view_obituaries", obituaryController.viewObituaries);

// Search
router.get("/search", obituaryController.searchObituaries);

// Read One
router.get("/obituary/:slug", obituaryController.viewSingleObituary);

// Edit
router.get("/edit/:id", obituaryController.editObituaryForm);
router.post("/edit/:id", obituaryController.updateObituary);

// Delete
router.get("/delete/:id", obituaryController.deleteObituary);

module.exports = router;