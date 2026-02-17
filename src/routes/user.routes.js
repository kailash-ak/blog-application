import express from "express";
import {loginHandler,signupHandler,profileHandler,logoutHandler} from "../controllers/user.controller.js";
import {authMiddleware} from "../middlewares/auth.middleware.js";
const userRouter=express.Router();

userRouter.post("/login",loginHandler);
userRouter.post("/signup",signupHandler);
userRouter.get("/profile",authMiddleware,profileHandler)
userRouter.post("/logout",logoutHandler);

export {userRouter};
