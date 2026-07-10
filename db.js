// const mongoose = require("mongoose");

// mongoose.connect("mongodb://127.0.0.1:27017/mydb")
// .then(() => console.log("MongoDB Connected"))
// .catch((err) => console.log(err));

// module.exports = mongoose;
const mongoose = require('mongoose');
const mongoURL = 'mongodb://127.0.0.1:27017/hotels'

mongoose.connect(mongoURL);

const db = mongoose.connection;
db.on('connected', ()=> {
    console.log('connected to mongo server');

});
db.on('error', (err)=> {
    console.error('mongo db connection erroe', err);

});
db.on('disconnected', ()=> {
    console.log('mongo db disconnected');

});
module.exports = db;