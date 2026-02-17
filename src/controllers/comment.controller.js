import {Comment} from "../models/comment.models.js";

async function createComment(req,res){
    const blogId=req.params.blogId || req.query.blogId;
    const content=typeof req.body?.content==="string" ? req.body.content.trim() : "";
    if(!blogId){
        return res.status(400).json({message:"blogId is required"});
    }
    if(!content){
        return res.status(400).json({message:"content is required"});
    }
    const userId=req.user?._id || req.user?.id;
    if(!userId){
        return res.status(401).json({message:"Unauthorized user"});
    }
    await Comment.create({
        content:content,
        createdBy:userId,
        blog:blogId
    });
    return res.status(201).json({message:"comment created successfully"});
}

async function deleteComment(req,res){
    const blogId=req.query.blogId;
    const commentId=req.query.commentId;
    if(!blogId || !commentId){
        return res.status(400).json({message:"blogId and commentId are required"});
    }
    await Comment.findOneAndDelete({
        _id:commentId,
        blog:blogId
    });
    return res.status(200).json({message:"comment deleted successfully"});
}

// to get replies with parent comment
async function getReplies(req,res){
    const {blogId,commentId}=req.params;
    const replies=await Comment.findOne({
        _id:commentId,
        blog:blogId,
    }).populate("replies");
    return res.status(200).json({data:replies});
}

// to create nested replies
async function createReply(req,res){
    const blogId=req.query.blogId;
    const commentId=req.query.commentId;
     if(!blogId || !commentId){
        return res.status(400).json({message:"blogId and commentId are required"});
    }
    const userId=req.user?._id || req.user?.id;
    const content=typeof req.body?.content==="string" ? req.body.content.trim() : "";
    if(!userId){
        return res.status(401).json({message:"Unauthorized user"});
    }
    if(!content){
        return res.status(400).json({message:"content is required"});
    }
    await Comment.create({
        content:content,
        createdBy:userId,
        blog:blogId,
        parentComment:commentId
    });
    return res.status(201).json({message:"reply created successfully"});
}

async function deleteReply(req,res){
    const {blogId,parentCommentId,replyId}=req.params;

    await Comment.findOneAndDelete({
        _id:replyId,
        blog:blogId,
        parentComment:parentCommentId
    });
    return res.status(200).json({message:"reply deleted successfully"})

}
export {createComment,deleteComment,getReplies,createReply,deleteReply};
