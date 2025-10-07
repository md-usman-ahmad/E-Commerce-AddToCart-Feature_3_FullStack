const express = require("express");
const Router = express.Router();
const dbQuery = require("../database/dbhelper.js");

Router.get("/", async function (request, response) {
  try {
    console.log("Electronics request originalURL =", request.originalUrl);
    console.log("Electronics request method =", request.method);

    let query = `select * from Electronics`;
    let params = [];
    let outputFromDB = await dbQuery(query, params);
    console.log("outputFromDB = ", outputFromDB);
    
    response.send(outputFromDB);
  } catch (error) {
    console.log("Electronics(backend) GET error", error);
  }
});


Router.post("/", async function(request,response){
  try {
    console.log("Electronics request originalURL =", request.originalUrl);
    console.log("Electronics request method =", request.method);
    console.log("Electronics request.body =", request.body);

    const {imgsrc,title,slogan,price} = request.body;
    let query = `insert into Electronics(imgsrc,title,slogan,price,createdAt) values(?,?,?,?,?)`
    let params = [imgsrc,title,slogan,price,new Date().toISOString().slice(0, 19).replace('T', ' ')];
    await dbQuery(query,params);
    response.send("Product Added");
  } catch (error) {
    console.log("Electronics(backend) POST error = ",error);
  }
})


module.exports = Router;
