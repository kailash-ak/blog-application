import express from "express";
import {createComment,deleteComment,getReplies,createReply,deleteReply} from "../controllers/comment.controller.js";
import {authMiddleware,roleBasedMiddleware} from "../middlewares/auth.middleware.js";

const commentRouter=express.Router();

commentRouter.post("/create",authMiddleware,createComment);
commentRouter.post("/create/:blogId",authMiddleware,createComment);
commentRouter.delete("/delete/:blogId/:commentId",authMiddleware,roleBasedMiddleware,deleteComment);
//to get replies with parent comment
commentRouter.get("/:blogId/:commentId/replies",authMiddleware,getReplies);

commentRouter.post("/:blogId/:commentId/replies",authMiddleware,createReply);
commentRouter.delete("/:blogId/:parentCommentId/replies/:replyId",authMiddleware,roleBasedMiddleware,deleteReply);

export {commentRouter};
