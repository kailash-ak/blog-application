import {Blog} from "../models/blog.models.js";

async function createBlogHandler(req,res){
    const userId=req.user?._id || req.user?.id;
    if(!userId){
        return res.status(401).json({message:"Unauthorized user"});
    }
    await Blog.create({
        title:req.body.title,
        content:req.body.content,
        user:userId,
        role:"admin"
    });
    res.status(201).json({message:"Blog created successfully"});

}
async function blogByTitleHandler(req,res){
    const{title}=req.params;
    const blogs=await Blog.find({title}).populate("user","username");
    res.status(200).json({message:"Blogs fetched successfully",data:blogs});

}

async function blogByIdHandler(req,res){
    const blogId=req.params.blogId || req.query.blogId;
    if(!blogId){
        return res.status(400).json({message:"blogId is required"});
    } 
    const blog=await Blog.findById(blogId).populate("user","username");
    res.status(200).json({message:"Blog fetched successfully",data:blog});
}

async function deleteBlogHandler(req,res){
    const blogId=req.params.blogId || req.query.blogId;
    await Blog.findByIdAndDelete(blogId);
    res.status(200).json({message:"Blog deleted successfully"});
}

async function blogWithCommentsHandler(req,res){
    const blogId=req.params.blogId || req.query.blogId;
    if(!blogId){
        return res.status(400).json({message:"blogId is required"});
    }
    const data=await Blog.findById((blogId)).populate({
        path:"comments",
        match:{parentComment:null},
        options:{sort:{createdAt:-1}}
    });
    res.status(200).json({message:"Blog with comments fetched successfully",data:data});
}



export {createBlogHandler,blogByTitleHandler,blogByIdHandler,deleteBlogHandler,blogWithCommentsHandler};
