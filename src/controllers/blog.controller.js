import {Blog} from "../models/blog.models.js";
import {User} from "../models/user.models.js";
import {redis} from "../config/redis.js";
async function createBlogHandler(req,res){
    const userId=req.user?._id || req.user?.id;
    if(!userId){
        return res.status(401).json({message:"Unauthorized user"});
    }
    await Blog.create({
        title:req.body.title,
        content:req.body.content,
        user:userId,
        tags:req.body.tags || [],
        role:"admin"
    });
    const tags=req.query.tags
    if (tags && tags.length>0){
        for (const tag of tags){
            const cached_key=`cached_tag:${tag.toLowerCase()}`;
            await redis.del(cached_key);
        }
    }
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

async function searchBlogHandler(req,res){
    const title=req.query.title;
    const username=req.query.username;
    if (title){
        const cached_key=`cached_blogs:${title}`;
        const cached=await redis.get(cached_key);
        if(cached)
        {
            console.log("Cache hit");
            return res.status(200).json({message:"Blogs fetched successfully",data:JSON.parse(cached)});
        }
        const blogs=await Blog.find({title:{$regex:title,$options:"i"}}).populate("user","username");
        await redis.set(cached_key,JSON.stringify(blogs),"EX",60);
        return res.status(200).json({message:"Blogs fetched successfully",data:blogs});
    }
    if(username){
        const cached_key=`cached_author:${username}`
        const cached=await redis.get(cached_key);
        if (cached){
            console.log("Cache hit");
            return res.status(200).json({message:"Author blogs fetched successfully",data:JSON.parse(cached)});
        }
        const author=await User.findOne({username:{$regex:`^${username}$`,$options:"i"}}).select("username email").populate("blogs");
        if(!author){
            return res.status(404).json({message:"Author not found"});
        }
        await redis.set(cached_key,JSON.stringify(author.blogs),"EX",60);
        return res.status(200).json({message:"Author blogs fetched successfully",data:author.blogs});
    }
    return res.status(400).json({message:"Please provide title or username to search"});
}

async function searchByTagHandler(req,res){
    const tag=req.query.tags;
    if(!tag){
        return res.status(400).json({message:"Please provide tags to search"});
    }

    const cached_key=`cached_tag:${tag.toLowerCase()}`;
    const cached=await redis.get(cached_key);
    if (cached){
        console.hit("cache hit")
        return res.status(200).json({message:"Blogs fetched successfully",data:JSON.parse(cached)});
    }
    console.log("cache miss");
    const blogs=await Blog.find({tags:tag}).populate("user","username");
    await redis.set(cached_key,JSON.stringify(blogs), "EX",15*60);
    res.status(200).json({message:"Blogs fetched successfully",data:blogs});
}



export {createBlogHandler,
    blogByTitleHandler,
    blogByIdHandler,
    deleteBlogHandler,
    blogWithCommentsHandler,
    searchBlogHandler,searchByTagHandler};
