import dotenv from 'dotenv'
import jwt from "jsonwebtoken"
import userModels from "../models/usermodels.js";

dotenv.config();

export const signinController = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization
        const token = authHeader.split(" ")[1]
        const decode = await jwt.verify(token, process.env.JWT_SECRET)
        req.user = decode
        next()
    } catch (error) {
        console.log(error);
    }
}

export const isAdmin = async (req, res, next) => {
    try {
        const user = await userModels.findById(req.user._id)
        if (user.role !== 1) {
            return res.status(201).send({
                success: false,
                msg: "Unauthorized user"
            })
        } else {
            //When using postman
            return res.status(201).send({
                success: true,
                msg: "Authorized user"
            })
            //If we are using our HTML code it will be this
            // next()
        }
    } catch (error) {
        console.log(error);
    }
}