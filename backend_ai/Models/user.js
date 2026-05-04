const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    email:{
        type: String,
        required: true,
        unique: true,  
        lowercase: true,
        trim: true
    },
    name:{
        type: String,
        required: true,
        trim: true
    },
    role:{
        type: String,
        enum: ["user", "admin"], 
        default: "user"
    },
    photoUrl:{
        type: String,
        default: ""
    },
},{
    timestamps: true
});

const userModel = mongoose.model("User", UserSchema);

module.exports = userModel;