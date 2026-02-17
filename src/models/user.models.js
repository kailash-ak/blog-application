import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const userSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true
    },
    password:{
        type:String,
        required:[true,"Password must be provided"]
    }
},{timestamps:true,
    toJSON:{virtuals:true},
    toObject:{virtuals:true}
});

userSchema.virtual("blogs",{
    ref:"Blog",
    localField:"_id",
    foreignField:"user"
});

userSchema.pre("save",async function(next){
    if(!this.isModified("password")) return next();
    this.password=await bcrypt.hash(this.password,10)
});

// methods for password comparision
userSchema.methods.checkPassword=async function(password){
    
        return await bcrypt.compare(password,this.password);
}

userSchema.methods.generateAccessToken=function(){
    const accesToken=jwt.sign({
        id:this._id,
        username:this.username,
        email:this.email
    },
    process.env.ACCESS_TOKEN_SECRET,
    {expiresIn:"15m"}
    );
    return accesToken;
}

userSchema.methods.generateRefreshToken=function(){
    const refreshToken=jwt.sign({
        id:this._id,
        username:this.username,
        email:this.email
    },
    process.env.REFRESH_TOKEN_SECRET,
    {expiresIn:"1d"}
    );
    return refreshToken;
}

userSchema.statics.verifyToken=function(token,type){
    try{
        if(type==="access"){
            return jwt.verify(token,process.env.ACCESS_TOKEN_SECRET);
        }
        else{
            return jwt.verify(token,process.env.REFRESH_TOKEN_SECRET);
        }
        
    }
    catch(error){
        throw new Error("Invalid or expired token");
    }
}

export const User=mongoose.model("User",userSchema);