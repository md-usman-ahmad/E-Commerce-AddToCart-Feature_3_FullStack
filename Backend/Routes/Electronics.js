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
    console.log("Electronics(backend) error", error);
  }
});

module.exports = Router;
