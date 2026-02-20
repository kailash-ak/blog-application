import { Blog } from "../models/blog.models.js";
import {User} from "../models/user.models.js";
import {redis} from "../config/redis.js";"
async function authMiddleware(req,res,next){
    const token=req.cookies.access_token;
    if (!token){
        return res.status(401).json({message:"access token missing ... UnAuthourized"});
    }
    try{
        const decoded=await User.verifyToken(token,"access");
        const userId=decoded?._id || decoded?.id;
        const isBlocked=await redis.get(`blocklist_${token}`);
        if(isBlocked){
            return res.status(401).json({message:"Token is blocked. Please login again."});
        }
        if(!userId){
            return res.status(401).json({message:"Invalid token payload"});
        }
        req.user={
            ...decoded,
            _id:userId
        };
        next();

    }
    catch(error){
        console.error("Error in auth middleware:",error);
        return res.status(401).json({message:"Invalid or expired token"});
    }
}

async function roleBasedMiddleware(req,res,next){
    const blogId=req.params.blogId || req.query.blogId;
    if(!blogId){
        return res.status(400).json({message:"blogId is required"});
    }
    const blog=await Blog.findById(blogId);
    const userRole=blog.role;
    if(userRole!=="admin"){
        return res.status(403).json({message:"Forbidden: you don't have access to perform this action"});
    }
    next();
}
export {authMiddleware,roleBasedMiddleware};
