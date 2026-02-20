import Redis from "ioredis";

const redis=new Redis(
    {
        port:6379,
        host:"localhost",
    }
);

redis.on("connect",()=>{
    console.log("Redis connected");
});

export {redis};