/*
 * Here only start server
 *
 */
require('dotenv').config()
// if you use this line only that you can access variable which you defile in .env file you can access whole express app 

const app = require("./src/app")
const connectToDB = require("./src/config/database")

connectToDB()

app.listen(3000,()=>{
    console.log('server is running on port 3000');
})

