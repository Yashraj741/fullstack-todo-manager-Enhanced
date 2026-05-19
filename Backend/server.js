require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json())

connectDB();

app.use("api/auth", require("./routes/authRoutes"))
app.use("api/todos", require("./routes/todoRoutes"))

app.get('/',(req,res)=>{
    res.send("TODO API Running Succesfully.");
})
const PORT = process.env.PORT;

app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`)
});
