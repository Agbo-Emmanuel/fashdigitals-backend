const mongoose = require('mongoose');

const mySchema = new mongoose.Schema({
    fullName: {
        type: String,
    },
    userName: {
        type: String,
    },
    email: {
        type: String,
        unique: true,
    },
    password: {
        type: String,
    },
    confirmPassword: {
        type: String,
    },
    phoneNumber: {
        type: Number,
    },
    token: {
        type: String,
        default: null
    },
    isAdmin: {
        type: Boolean,
        default: false
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    isKycVerified: {
        type: Boolean,
        default: false
    },
    profileImage: {
        type: String, // Store the URL of the image
        default: null // Default value in case no image is uploaded
    },
});

const myModel  = mongoose.model('User', mySchema);
module.exports = myModel;
