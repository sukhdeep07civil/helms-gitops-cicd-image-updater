import express from "express";
import Redis from "ioredis";

const app = express();
const PORT = process.env.PORT || 3000;

const redis = new Redis({
    host: process.env.HOST,
    port: process.env.PORT,
    retryStrategy: (times)=>{
        return Math.min(100*times, 2000);
    }
})

redis.on("connect",()=>{
    console.log("connected to redis");
})

redis.on("error",(error)=>{
    console.log("Error connecting to redis", error.message);
})

app.get("/",async(req,res)=>{
    await redis.incr("hits");
    const hits = await redis.get("hits");
    res.status(200).send(`The number of hits on this site is: ${hits} `);
})

app.listen(PORT, (req,res)=>{
    console.log(`App is listening on port ${PORT}`);
})