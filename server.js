//  function add(a,b){
//     return a +b;
//  }
//  var res = add(4,8


//  )
//  console.log(res)
// var fs = require('fs');
// var os = require('os');
// var user = os.userInfo();
// console.log(user.username)

// fs.appendFile('greeting.txt', 'hi' + user.username + '!', ()=>{
//     console.log('file is created')
// });








// this is actuall code

const express = require("express");
const app = express();
const db = require('./db');
const bodyParser = require('body-parser');
const Person = require("./models/person");
const MenuItem= require("./models/MenuItem");
app.use(bodyParser.json());



const personRoutes = require('./routes/personRoutes');
const menuItemRoutes = require('./routes/menuItemRoutes');
app.use('/person', personRoutes);
app.use('/menu', menuItemRoutes);





app.listen(3000, () => {
    console.log("Server is running on port 3000");
});






// till here |^


// const express = require("express");
// const app = express();

// const db = require("./db");
// const Person = require("./models/person");

// app.use(express.json());

// console.log("FILE LOADED");

// app.post("/person", async (req, res) => {

//     console.log("========== REQUEST RECEIVED ==========");
//     console.log(req.body);

//     try {

//         console.log("Before save");

//         const newPerson = new Person(req.body);

//         const response = await newPerson.save();

//         console.log("AFTER SAVE");
//         console.log(response);

//         return res.status(200).json(response);

//     } catch (err) {

//         console.log("ERROR OCCURRED");
//         console.log(err);

//         return res.status(500).json(err);
//     }

// });

// app.listen(3000, () => {
//     console.log("SERVER STARTED");
// });

// require("./db");

// const express = require("express");
// const app = express();

// app.listen(3000, () => {
//     console.log("Server running on port 3000");
// });
// const express = require("express");
// const mongoose = require("mongoose");

// const app = express();

// mongoose.connect("mongodb://127.0.0.1:27017/mydb")
// .then(() => {
//     console.log("MongoDB Connected");
// })
// .catch((err) => {
//     console.log(err);
// });

// app.listen(3000, () => {
//     console.log("Server is running on port 3000");
// });