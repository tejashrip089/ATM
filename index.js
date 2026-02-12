// const http = require("http");


// const server = http.createServer((req, res) => {
//  res.write("Hello Triveni! Node.js is running 🚀");
//  res.end();
// });


// server.listen(3000, () => {
//  console.log("Server running at http://localhost:3000");-
// });

const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/atm")
    .then(() => console.log("Connected to MongoDB "))
    .catch((err) => console.error("Could not connect to MongoDB",err));



app.get("/", (req, res) => {
 res.send("Hello Triveni! Express.js is running 🚀");
});
app.use('/api', require('./routes/accountRoute'));

app.listen(3000, () => {
 console.log("Server running at http://localhost:3000");
});