require("dotenv").config();
const path = require("path");
const app = require(path.join(__dirname,"app","index"));







const port = process.env.PORT || 3000;



app.listen(port,()=>{
    console.log(`App server running on port ${port}`);
})
