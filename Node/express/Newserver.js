import connectDb from "./dB/connect.js";
import express from "express"
import path from "path"
import deotenv from "dotenv";
import colors from "colors";
import morgan from "morgan";
import authroute from "./routes/authroute.js";

//Connecting to the database
deotenv.config();
connectDb();

const app = express()

//To convert all datas to json format
app.use(express.json());
//To monitor the data being collected from the server stated in it (parenthesis)
app.use(morgan("dev"))
//To encode all data 
app.use(express.urlencoded({ extended : false }));

//To read the work folder and open on localhost
app.use("/", express.static(path.join(process.cwd(), "/Project-6")))
app.use("/api/v1/aurora", authroute)

const myPort = process.env.myPort || 2700;
app.listen(myPort, () => {
    console.log(`Server running on port ${myPort} `.bgGreen);
})