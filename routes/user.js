const express = require("express");

const router = express.Router();

const {
  registerUser,
  loginUser,
  getUsers,
  uploadProfilePic,
} = require("../controllers/user");

const { auth } =
  require("../middleware/auth");

const upload =
  require("../middleware/upload");

// Register
router.post(
  "/register",
  registerUser
);

// Login
router.post(
  "/login",
  loginUser
);

// Get All Users
router.get(
  "/all",
  getUsers
);

// Upload Profile Photo
router.post(
  "/upload-photo",
  auth,
  upload.single("image"),
  uploadProfilePic
);

module.exports = router;