import mongoose from "mongoose";

const commentSchema=mongoose.Schema({
    content:{
        type:String,
        required:true
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    blog:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Blog",
        required:true
    },
    parentComment:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Comment",
        default:null
    }
},{timestamps:true,
    toJSON:{virtuals:true},
    toObject:{virtuals:true}

});

/// virtual field for replies 
commentSchema.virtual("replies",{
    ref:"Comment",
    localField:"_id",
    foreignField:"parentComment"
});

export const Comment=mongoose.model("Comment",commentSchema);