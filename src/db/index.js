import mongoose from 'mongoose';
const connectDB=async()=>{
    try{
        //console.log(`${process.env.MONGODB_URL}`);
        const connectionInstance=await mongoose.connect(`${process.env.MONGODB_URL}/${process.env.DB_NAME}`);
        console.log(`MongoDB connection successful:${connectionInstance.connection.host}`);

    }
    catch(error){
        console.error('Database connection error:',error);
        process.exit(1)
    }
}
export {connectDB};
/* Your .env has:
MONGODB_URL=mongodb+srv://kailashnaidu93_db_user:Hulk@smash1@blogcluster.ntnchfz.mongodb.net
the password Hulk@smash1 contains @, so the URI now has two @ signs and is invalid.
Fix

URL‑encode the password (replace @ with %40) in MONGODB_URL. Example .env change:
MONGODB_URL=mongodb+srv://kailashnaidu93_db_user:Hulk%40smash1@blogcluster.ntnchfz.mongodb.net
 */