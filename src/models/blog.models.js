import mongoose from "mongoose";

const blogSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    content:{
        type:String,
        required:true
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    tags: {
        type:[String],
        default:[]
    },
    role:{
        type:String,
        enum:["admin","user"],
        default:"user" 
    }
},{timestamps:true,
    toJSON:{virtuals:true},
    toObject:{virtuals:true}
});

blogSchema.virtual("comments",{
    ref:"Comment",
    localField:"_id",
    foreignField:"blog"
});

export const Blog=mongoose.model("Blog",blogSchema);