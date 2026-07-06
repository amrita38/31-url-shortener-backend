const express = require("express");
const {connectToMongoDB}= require("./connect")
const urlRoute = require("./models/url")
const Route = require("./routes/url");
// const router = require("./routes/url");

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is running");
});

connectToMongoDB("mongodb://localhost:27017/short-url")
.then(()=>console.log("mongodb connected"));

app.use("/url",urlRoute);

app.get("./shortId",async(req,res)=>{
  const shortId = req.params.shortId;
  const entry = await URL.findOneAndUpdate(
    {
      shortId
    },
    {
      $push:{
        visitHistory: {
          timestamp:Date.now(),
        }
      }
    }
  );
  res.redirect(entry.redirectURL);
});
app.listen( PORT,()=>{
    console.log(`server running on: http://localhost:${PORT}`);
})