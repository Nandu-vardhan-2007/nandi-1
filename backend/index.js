const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");
const User = require("./models/User");
const TempOtp = require("./models/TempOtp");

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.error(err));

// Configure nodemailer with Gmail app password
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

app.post("/send-otp", async (req, res) => {
    const { email, password } = req.body;
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    try {
        await TempOtp.findOneAndUpdate({ email }, { otp, password }, { upsert: true });
        await transporter.sendMail({
            from: process.env.SMTP_FROM,
            to: email,
            subject: "Your OTP Code",
            text: `Your OTP is ${otp}`
        });
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

app.post("/verify-otp", async (req, res) => {
    const { email, otp } = req.body;
    const record = await TempOtp.findOne({ email });
    if (!record || record.otp !== otp) {
        return res.status(400).json({ success: false, message: "Invalid OTP" });
    }
    const user = new User({ email, password: record.password });
    await user.save();
    await TempOtp.deleteOne({ email });
    res.json({ success: true });
});

app.post("/login", async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    if (!user) return res.status(401).json({ success: false });
    res.json({ success: true, redirect: "https://github.com/Nandu-vardhan-2007" });
});

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});
