const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb+srv://sauryadubey91_db_user:test123@cluster0.jqspfwp.mongodb.net/resumeAI?retryWrites=true&w=majority");

        console.log("Database Connected Successfully");
    } catch (err) {
        console.log("DB Error", err.message);
    }
};

module.exports = connectDB;