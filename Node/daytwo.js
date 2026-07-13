const path = require("path")
const fs = require("fs")

// console.log(path.join("C", "User", "Adeleke", "Favour", "Oluwamayokun", "Javascript", "node", "daytwo.js"));

//path.join is used to construct path

// var favour = path.join("C", "User", "Adeleke", "Favour", "Oluwamayokun", "Javascript", "node", "daytwo.js")
// console.log(favour);
// console.log(path.basename(favour));
// console.log(path.dirname(favour));
// console.log(path.extname(favour));
// console.log(path.parse(favour));
// console.log(path.isAbsolute(favour));



fs.readFile(path.join(__dirname, "file", "text.txt"), "utf8", (err, data)=>{
    if (err) throw err
    console.log(data);
})

fs.writeFile(path.join(__dirname, "file", "text2.txt"), "Second name is Oluwamayokun", (err)=>{
    if (err) throw err
    console.log("write file success");
})

fs.appendFile(path.join(__dirname, "file", "text.txt"), "\nother name is Favour", (err)=>{
    if (err) throw err
    console.log("append file success");
})

fs.rename(path.join(__dirname, "file", "text.txt"), path.join(__dirname, "file", "newname.txt"), (err)=>{
    if (err) throw err
    console.log("Rename file success");
})




//fs promise

