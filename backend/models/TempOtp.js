const mongoose = require("mongoose");
const TempOtpSchema = new mongoose.Schema({
    email: String,
    otp: String,
    password: String
});
module.exports = mongoose.model("TempOtp", TempOtpSchema);
