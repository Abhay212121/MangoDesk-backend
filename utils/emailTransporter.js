const nodemailer = require("nodemailer");
const dotenv = require('dotenv')
dotenv.config()

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.MY_EMAIL,
        pass: process.env.MY_PASS,
    },
});

const sendEmail = async (to, subject, text) => {
    try {
        const info = await transporter.sendMail({
            from: 'Abhay Sharma abhay.work.02@gmail.com',
            to,
            subject,
            text,
        });
        console.log("Email sent: " + info.messageId);
    } catch (error) {
        console.error("Error sending email:", error);
    }
};

module.exports = sendEmail