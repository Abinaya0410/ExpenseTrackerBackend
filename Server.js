//STEP 1 PORT CREATION
const express = require("express")
const app = express()
const PORT = 3333

//npm i cors for installation 
//cors to match localhost
const cors = require("cors")
app.use(cors())

app.use(express.json());   //MIDDLEWARE

app.get("/",(req,res)=>{     //check whether the response is working
    res.send("hello world")
})


//-----------------------------------------------------------------------------------------------------------------//


//CONNECT TO MONGODB STEP 2
const mongoose = require("mongoose")
mongoose.connect("mongodb+srv://Abinaya:Abikavi123@cluster0.ujk3ggq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0").then(() => {    // mongoose.connect -- to connect backend and database
    console.log("Connection Successful")              //.then and .catch refer javascript   // here the bitexpense is the db name that we are giving
})
.catch((error) => {
    console.log("Connection failed")
})

//-----------------------------------------------------------------------------------------------------------------//

// STEP - 3   --------------- CREATE SCHEMA AND MODEL FOR THE EXPENSE TRACKER 
const expenseSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true
    },

    amount:{
        type:Number,
        required: true
    }
})

const Expense = mongoose.model("Expense",expenseSchema)   //MODEL FOR THAT SCHEMA
// here u do not want to export the schema because u created in the same file.


//-----------------------------------------------------------------------------------------------------------------//


//STEP 4 CREATE ROUTES CREATE A NEW FOLDER  --REFER --> Routes --> expenseRoutes.js
//here u import the expenseRouter file that u created for routes writing 

const expenseRoutes = require("./Routes/expenseRoutes");
app.use("/expense", expenseRoutes);   //this is the route for postman if it checks /expense 
                                      // then it leade to expenseRoutes and checks for next Route

//-----------------------------------------------------------------------------------------------------------------//

//THIS ALSO STEP 1
app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`)
})


