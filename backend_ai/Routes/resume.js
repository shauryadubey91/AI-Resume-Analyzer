const express = require("express");
const router = express.Router();

const {
    addResume,
    getAllResumesForUser,
    getResumeForAdmin
} = require("../controllers/resume");

const upload = require("../utils/multer");

// ✅ YAHI MISSING THA

router.post("/add", upload.single("file"), addResume);
// router.get("/user/:user", getAllResumesForUser);
// router.get("/admin", getResumeForAdmin);

module.exports = router;