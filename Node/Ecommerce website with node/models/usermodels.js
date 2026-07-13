import mongoose from "mongoose";

//userschema is for setting the scheme of user, for structuring how the data collected will be like

const userSchema = new mongoose.Schema({
    Name: {
        type: String,
        required: true,
        trim: true //trim is to recognise both lowercase and uppercase as same data type 
    },
    userName: {
        type: String,
        required: true,
        trim: true
    },
    Email: {
        type: String,
        required: true,
        unique: true //unique means only one of it will be accepted into the db
    },
    password: {
        type: String,
        required: true
    },
    phoneNumber: {
        type: String,
        required: true,
        unique: true
    },
    role: {
        type: Number,
        default: 0 //0 for user role, 1 for admin role or change type to string and write user or admin
    }
}, { timestamps : true }) //timestamps is used to record the time each of these entries are made

export default mongoose.model("user", userSchema)