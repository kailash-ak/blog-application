import express from "express";
import {authMiddleware,roleBasedMiddleware} from "../middlewares/auth.middleware.js";
import { createBlogHandler,blogByTitleHandler,blogByIdHandler,deleteBlogHandler,blogWithCommentsHandler,searchBlogHandler,searchByTagHandler} from "../controllers/blog.controller.js";
const blogRouter=express.Router();
 
blogRouter.post("/create",authMiddleware,createBlogHandler);
// get all blogs of same topic(title)
blogRouter.get("/search/tags",authMiddleware,searchByTagHandler);
blogRouter.get("/search",authMiddleware,searchBlogHandler);
blogRouter.get("/:title",authMiddleware,blogByTitleHandler);

//get blog by blog id
blogRouter.get("/id/:blogId",authMiddleware,blogByIdHandler);

blogRouter.delete("/delete",authMiddleware,roleBasedMiddleware,deleteBlogHandler);
blogRouter.get("/:blogId/comments",authMiddleware,blogWithCommentsHandler);

export{blogRouter};




