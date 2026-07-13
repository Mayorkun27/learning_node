//Server
import path from 'path';
import express from 'express';
const app = express();

//Password encryption
import bcrypt from 'bcrypt';

//Connecting to database (MongoDB)
import dotenv from 'dotenv';

import connectdB from './dB/connect.js';

import colors from 'colors';
import morgan from 'morgan';

import userModels from './models/usermodels.js';

import authroute from './routes/authroute.js';

import productroute from './routes/productroute.js';

dotenv.config();
connectdB();

//For getting user info from the sign up page
app.use(express.json());
app.use(morgan("dev"))
app.use(express.urlencoded({ extended: false }));

//To load my server
app.use('/', express.static(path.join(process.cwd(), '/public')));
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

// app.use('*', express.static(path.join(process.cwd(), "/view", "errorpage.html")))

//Using postman to send data to the database 
app.use('/api/v1/auth', authroute);

app.use('/api/v1/product', productroute)

const PORT = process.env.PORT || 9000
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`.bgMagenta);
});