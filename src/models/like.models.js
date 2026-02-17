import mongoose from "mongoose";

const likeSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    blog:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Blog"
    },
    comment:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Comment"
    }
});

export const Like=mongoose.model("Like",likeSchema);