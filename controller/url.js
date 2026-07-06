
const URL = require("../models/url");
const shortid = require("shortid");

async function generateNewShortURL(req,res){
    const body = req.body;
    if(!body.url){
       return res.status(404).json({ error: "url is required" }); 
    }
    const shortID = shortid.generate();
    await URL.create({
        shortId: shortID,
        redirectURL: body.url,
        visitHistory:[],
    });
    return res.json({
    id: shortID,
});
}

module.exports = {
  generateNewShortURL,
};