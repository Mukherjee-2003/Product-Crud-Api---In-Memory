const path = require("path");
const express = require("express");
const app = express();
const router = require(path.join(__dirname,"routes","productRouter"));
const swaggerJsDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const SwaggerOptions = require('../swagger.json');
const swaggerDocument = swaggerJsDoc(SwaggerOptions);

app.use(express.json());
app.use(express.urlencoded({extended: true}));
//*swagger js doc
app.use('/api-docs',swaggerUi.serve,swaggerUi.setup(swaggerDocument));

app.use("/api/products",router);
app.use((req,res,next)=>{
    res.status(404).json({message:" Endpoint not found"});
})

module.exports = app;