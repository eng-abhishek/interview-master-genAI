/*   app js need
 *  
 *  1) initiale server 
 *  2) All middleware route ko use krna
 *  
 * 
 */
const cors = require("cors");
const express = require("express");
const cookieParser = require("cookie-parser")
const bodyParser = require("body-parser")
const multer = require('multer');

/* require all auth router  */
const authRouter = require("./routes/auth.routes")

const app = express();

// it will allow all URL to access backend APIs cors() is a middleware all time use cors()
app.use(cors());


app.use(cookieParser())



app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// app.use(bodyParser.json())

// app.use(bodyParser.urlencoded({extended:true}))

// it will allow specific URL to access backend APIs
// app.use(cors({
//     origin:'http://localhost:5173',
//     method:['GET','POST','PUT','DELETE'],
//     allowedHeaders: ['Content-Type', 'Authorization']
// }))

// app.use(express.json())


/* using all auth router here */
app.use('/api/auth',authRouter)


const router = express.Router()


module.exports = app;