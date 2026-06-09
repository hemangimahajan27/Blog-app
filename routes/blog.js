const express = require("express");
const { auth } = require("../middleware/auth");

const router = express.Router();

const {
  createBlog,
  getBlogs,
  getBlog,
  updateBlog,
  deleteBlog,
  likeBlog,
  addComment,
} = require("../controllers/blog");

router.post("/create", auth, createBlog);

router.get("/all", getBlogs);

router.get("/:id", getBlog);

router.put("/update/:id", auth, updateBlog);

router.delete("/delete/:id", auth, deleteBlog);

router.put("/like/:id", auth, likeBlog);

router.post("/comment/:id", auth, addComment);

module.exports = router;