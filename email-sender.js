const nodemailer = require("nodemailer");

// Replace with your own email service credentials
const transporter = nodemailer.createTransport({
  service: "gmail", // or another service like 'hotmail', 'yahoo', etc.
  auth: {
    user: "your-email@gmail.com",
    pass: "your-app-password", // Use an app-specific password if using Gmail
  },
});

const mailOptions = {
  from: "your-email@gmail.com",
  to: "recipient-email@example.com", // send to yourself
  subject: "Test Email from Node.js",
  text: "Hello, this is a test email sent from my Node.js script!",
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log("Error:", error);
  } else {
    console.log("Email sent:", info.response);
  }
});
