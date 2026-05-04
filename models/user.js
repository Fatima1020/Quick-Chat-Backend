const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    firstname: {
        type: String,
        required: true
    },
    lastname: {
        type: String,
        required: true
    },
    email: { 
        type: String,
        required: true
    },
    password: { 
        type: String,
        required: true,
        select: false
    },
    profilePic: { 
        type: String,
        required: false,
        minlength: 8
    }
}, {timestamps: true})

module.exports = mongoose.model('users', userSchema);