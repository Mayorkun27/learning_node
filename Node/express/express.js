// bcrypt, mongoose, morgan, colors, 


import path from "path"
import express from "express"
import bcrypt from "bcrypt"

const app = express();

// app.get("/", (req, res) => {
//     res.sendFile(path.join(process.cwd(), "Project-4", "index.html"))
// })

// app.get("/style.css", (req, res) => {
//     res.sendFile(path.join(process.cwd(), "Project-4", "style.css"))
// })

// app.get("/fontawesome-free-6.4.2-web", (req, res) => {
//     res.sendFile(path.join(process.cwd(), "Project-4", "fontawesome-free-6.4.2-web"))
// })

// app.get("/images/img1.jpeg"), (req, res) => {
//     res.sendFile(path.join(process.cwd(), "Project-4", "images/img1.jpeg"))
// }

// fastest way to load page to server

//app.use is used to load the whole folder
app.use("/", express.static(path.join(process.cwd(), "Project-4")))

// app.get to a single file
app.get("/api", (req, res) => {
    res.sendFile(path.join(process.cwd(), "api.json"))
})

// app.post to get info from a web page
app.use(express.json()); //This is use to get the required infos in json format
app.use(express.urlencoded({extended : false})) // This is used to encode the data coming into the website 
app.post("/signup.html", (req, res) => {
    try {
        const {name, email, number, password} = req.body //req.body is used to get the data we need from the post "file"
        bcrypt.hash(password, 20, (err, hash) => {
            if (err) throw err;
            console.log(
                {
                    "Name": name,
                    "Email": email,
                    "Phonenumber": number,
                    "Password": hash
                }
            )
        })
        
    res.sendFile(path.join(process.cwd(), "Project-4", "index.html"))
    } catch (error) {
        res.writeHead(404);
        res.end("Data couldn't be acquired")
    }
})


app.listen(8888, () => {
    console.log("server running on port 8888");
})

// app.use("/", express.static(process.cwd(), "Project-4"));

// app.use()
