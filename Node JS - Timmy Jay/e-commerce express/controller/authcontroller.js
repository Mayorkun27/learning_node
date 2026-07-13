import { passwordHash, passwordCompare } from "../helper/authhelper.js";
import userModels from "../models/usermodels.js";
import jwt from "jsonwebtoken"

//Sign up
export const registerClient = async (req, res) => {
    try {
        const {fullname, username, email, telephone, password} = req.body
        console.log(fullname, username, email);

        //!name means if the input is empty
        if (!fullname) {
            return res.send("Fuck you! Enter your name.")
        }
        if (!username) {
            return res.send("Fuck you! Enter your username.")
        }
        if (!email) {
            return res.send("Fuck you! Enter your email address")
        }
        if (!telephone) {
            return res.send("Fuck you! Enter a valid Phone Number")
        }
        if (!password) {
            return res.send("Fuck you! Enter your password.")
        }
        const hashedPassword = await passwordHash(password)

        //Checking if the username & email is already in use
        const usName = await userModels.findOne({username})
        const usEmail = await userModels.findOne({email})

        if (usName && usEmail) {
            return res.status(201).send({
                success: false,
                msg: 'Username or email already exists'
            })
        }

        const newUser = await new userModels({fullname, username, email, telephone, password: hashedPassword}).save();
        res.status(200).send({
            success: true,
            msg: 'User saved successfully',
            newUser
        })


    } catch (error) {
        res.status(404).send({success : false, msg: error.message});
    }
}   

//Log In
export const loginClient = async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(201).send({
                success: false,
                msg: "Unable to Login, please enter a correct password and email",
            })
        }

        const user = await userModels.findOne({email});
        if (!user) {
            return res.status(404).send({
                success: false,
                msg: "User does not exist"
            })
        }
        
        //Comparing the hashedpassword in the database with the password inputing in the login
        const match = await passwordCompare(password, user.password)
        if (!match) {
            return res.status(201).send({
                success: false,
                msg: "Password Incorrect"
            })
        }

        const token = await jwt.sign({_id: user._id}, process.env.JWT_SECRET, {expiresIn: "2d"})
        res.status(200).send({
            success: true,
            msg: "Login successful!",
            user: {
                name: user.name,
                username: user.username,
                email: user.email
            },
            token
        })
    } catch (error) {
        res.status(404);
        res.end(error);
    }
}

export const getUsers = async (req, res) => {
    try {
        const allUsers = await userModels.find();
        console.log(allUsers);
        res.json(allUsers)
    } catch (error) {
        res.status(404);
        res.end(error);
    }
}