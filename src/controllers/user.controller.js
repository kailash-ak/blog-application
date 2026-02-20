import {User} from '../models/user.models.js';
import {redis} from "../config/redis.js";
async function loginHandler(req,res){
    const {email,password}=req.body;
    if (!email || !password){
        return res.status(404).json({message:"email and password fields are required"});
    }
    try{
        const existingUser=await User.findOne({email});
        if(!existingUser){
            return res.status(404).json({message:"user not found"});
        }
        const isPasswordValid=await existingUser.checkPassword(password)
        if(!isPasswordValid){
            return res.status(401).json({message:"invalid credentials"});
        }
        const access_token=existingUser.generateAccessToken();
        res.cookie("access_token",access_token,{
            httpOnly:true,
            sameSite:"strict",
            maxAge:15*60*1000,
            secure:process.env.NODE_ENV==="production"
        })
        .status(200).json({message:"Login successful"});
    }
    catch(error){
        console.error("Error during Login:",error);
    }
}

async function signupHandler(req,res){
    const {username,email,password}=req.body;
    if(!username || !email || !password){
        return res.status(400).json({message:"All fields are required"});
    }
    try{
        const existingUser=await User.findOne({email});
        if (existingUser){
            return res.status(409).json({message:"User already exists"});
        }
        const newUser=await User.create({
            username,
            email,
            password
        });
        res.status(200).json({message:"User registered successfully",
            data:{
                id:newUser._id,
                username:newUser.username,
                email:newUser.email
            }
        });
    }
    catch(error){
        console.error("Error during Signup:",error);
        res.status(error.status || 500).json({message:error.message || "Internal Server Error"});
    }

}

async function profileHandler(req,res){
    const uid=await req.user.id;
    const data=await User.findById(uid).select("-password");
    return res.status(200).json({message:"User profile fetched successfully",data});  

}

async function logoutHandler(req,res){
    const token=req.cookies.access_token;
    const time_left=req.user.expMath.floor(Date.now()/1000);
    await redis.set(`blocklist_${token}`,"blocked","EX",time_left)
    res.clearCookie("access_token",{
        httpOnly:true,
        sameSite:"strict",
        secure:process.env.NODE_ENV==="production"
    })
    .status(200).json({message:"Logged out successfully"});
}
export {loginHandler,signupHandler,profileHandler,logoutHandler};