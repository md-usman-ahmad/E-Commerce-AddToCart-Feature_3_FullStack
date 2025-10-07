const express = require("express");
const app = express();

const bodyParser = require("body-parser");
const cors = require("cors");

        // Middlewares 
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended :true}));
app.use(
    cors({
        origin : "*"
    })
);

const Electronics = require("./Routes/Electronics.js");
app.use("/Electronics", Electronics);   

app.listen(4000,function(){
    console.log("Server is running on port 4000");
});
