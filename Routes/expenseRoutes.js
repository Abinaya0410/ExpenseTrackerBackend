
//STEP 4 CREATE ROUTES FOR THE EXPENSE TRACKER

const express = require("express")   // import express since it is a new file step 1
const router = express.Router()  // use this line to write routes important also this is the name for router.post or router.get
const mongoose = require("mongoose")  // import mongoose which connects to mongodb step 2
const Expense = mongoose.model("Expense") //import the created model schema here  step 3



//POST ROUTE FOR ADDING EXPENSES AND TITLE
router.post("/post", async (req, res) => {
    try {
        const { title, amount } = req.body;   //get the title and amount from the body of postman

        const NewExpense = new Expense({
            title,
            amount
        })                              // the new id we get is in the form of an object

        await NewExpense.save();       //save the new object (u are posting here so save )
        res.json({ message: "Expense created successfully", expense: NewExpense })
    } catch (error) {
        res.send({ message: "Error creating expense", error: error.message })
    }
})


//GET ROUTE FOR DISPLAYING THE ANSWER IN EXPENSE TRACKER
router.get("/get", async (req, res) => {
    try {
        const expenses = await Expense.find();   //mongoDB syntax 


        //here no save since you are getting the saved objects
        res.json({ message: "Expenses retrived successfully", expenses })
    } catch (error) {
        res.send({ message: "Error getting expenses", error: error.message })
    }
})


//DELETE ROUTE TO DELETE EXPENSES IN EXPENSE TRACKER
router.delete("/delete/:id", async (req, res) => {

    try {
        const { id } = req.params;
        const data = await Expense.findByIdAndDelete(id);
        res.send({ message: "Expense deleted successfully" })
    }

    catch (error) {
        res.send({ message: "Cannot delete id", error: error.message })
    }
})


module.exports = router; //export this router(u created here) and import it in the sever.js