import express from "express";

import {
  allBlogs,
  createBlog,
  deleteBlog,
  userBlogs,
} from "../controllers/blog.controller.js";
const router = express.Router();
router.post("/create",createBlog);

router.get("/all", allBlogs);
router.delete("/delete/:id", deleteBlog);
router.get("/user/blogs", userBlogs);
export default router;
