import mongoose from "mongoose"
import dotenv from "dotenv"
import colors from "colors"

dotenv.config();

const connectDb = async () => {
    try {
        const cnct = await mongoose.connect(process.env.MONGO_URL);
        console.log(`MongoDB connected on host ${cnct.connection.host}`.bgGreen); 
    } catch (err) {
        console.log(`The error is ${err.message} `.bgRed);   
    }
}

export default connectDb;