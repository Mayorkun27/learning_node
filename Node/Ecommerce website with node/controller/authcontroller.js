import { token } from "morgan";
import { passwordHash, passwordCompare } from "../helper/authhelper.js";
import userSchema from "../models/usermodels.js";
import jwt from "jsonwebtoken";

//Sign up 
export const registerClient = async (req, res) => {
    try {
        const {Name, Email, userName, phoneNumber, password} = req.body
        console.log(Name, Email, password, phoneNumber);

        //!Name means if the input is empty
        if (!Name) {
            return res.send("Fool! Enter your Name.")
        }
        if (!Email) {
            return res.send("Fool! Enter your Email address.")
        }
        if (!userName) {
            return res.send("Fool! Enter your user name.")
        }
        if (!phoneNumber) {
            return res.send("Fool! Enter your phone number.")
        }
        if (!password) {
            return res.send("Fool! Enter your password.")
        }

        //Checking if the phone number & email is already in use
        const usPhone = await userSchema.findOne({phoneNumber})
        const usEmail = await userSchema.findOne({Email})

        if (usPhone && usEmail) {
            return res.status(201).send({
                success : false,
                msg : "Phone Number or Email already exists"
            })
        }

        const hashedPassword = await passwordHash(password)

        const newUser = await new userSchema({ Name, Email, userName, phoneNumber, password : hashedPassword}).save();
        res.status(200).send({
            success : true,
            msg : "User registered successfully",
            newUser
        })

    } catch (error) {
        res.status(404).send({ success : false, msg : error.message});
        console.log(error.message);
    }
}

// //Log In
export const loginClient = async (req, res) => {
    try {
        const { Email, password } = req.body
        if (!Email || !password) {
            return res.status(201).send({
                success : false,
                msg : "Unable to login fool, enter a correct password and email",
            })
        }

        const user = await userSchema.findOne({Email});
        if (!user) {
           return res.status(404).send({
            success : false,
            msg : "User does not exist"
           }) 
        }

        //Comparing the hashedpassword in the database with the password inputing in the login
        const match = await passwordCompare(password, user.password)
        if (!match) {
            return res.status(201).send({
                success : false,
                msg : "Incorrect password"
            })
        }

        let redirectUrl = '';
        // Determine the redirect URL based on the user's role
        switch (user.role) {
            case 1:
                redirectUrl = '/admindash.html';
                break;
            case 0:
            redirectUrl = '/index.html';
                break;
        }

        const token = jwt.sign({ _id : user._id }, process.env.JWT_SECRET, { expiresIn : "10s"})   

        if (redirectUrl === "/admindash.html") {
            res.redirect("/admindash.html");
            console.log("name" + user.Name, "email" + user.Email, "username" + user.userName, "Telephone" + user.phoneNumber, "role" + user.role, "token" + token);
        } else {
            res.redirect("/");
            console.log("name" + user.Name, "email" + user.Email, "username" + user.userName, "Telephone" + user.phoneNumber, "role" + user.role, "token" + token);
        }
        

             

        // res.status(200).send({
        //     success : true,
        //     msg : "Login successful!",
        //     user : {
        //         name : user.Name,
        //         email : user.Email,
        //         username : user.userName,
        //         Telephone : user.phoneNumber,
        //         role : user.role
        //     },
        //     token,
        //     redirectUrl // Send the redirect URL along with the response
        // })

        // if(redirectUrl === "/admindash.html") {
        //     res.redirect("/admindash.html")
        // } else {
        //     res.redirect("/")
        // }

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'An internal server error occurred.' });
    }
}

export const getUsers = async (req, res) => {
    try {
        const allUsers = await userSchema.find();
        console.log(allUsers);
        res.json(allUsers)
    } catch (error) {
        res.status(404).end(error);
    }
}

// Logout route
export const logoutClient = (req, res) => {
    try {
        // To logout, simply clear the token from the client-side.
        // If you're using cookies to store the JWT token:
        res.clearCookie('token');

        // Redirect to the login page
        return res.redirect('/login.html');
        
        // If you're using local storage or another client-side storage method, 
        // you would handle the token removal on the client side (e.g., with JavaScript).
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'An internal server error occurred.' });
    }
};

// Assuming you have an Express route for logout
// export const logoutClient = async (req, res) => {
//     try {
//         // Clear the authentication token from the client side
//         // In a typical scenario, this might involve clearing the token from localStorage or cookies
//         token.delete();
        
//         // Redirect the user to the login page or any other desired page
//         res.redirect('/login.html');
//     } catch (error) {
//         console.error('Error logging out:', error);
//         res.status(500).send('Error logging out');
//     }
// };

