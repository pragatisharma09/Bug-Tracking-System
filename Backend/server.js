const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const auth = require("./routes/auth");

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/bugnexis")
.then(() => console.log("MongoDB Connected ✅"))
.catch(err => console.log(err));


app.use("/api/auth", auth);


app.get("/", (req,res)=>{
    res.send("Backend is running 🚀");
});


const PORT = 5000;

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
});
const bugRoutes = require("./routes/bug");
app.use("/api/bugs", bugRoutes);