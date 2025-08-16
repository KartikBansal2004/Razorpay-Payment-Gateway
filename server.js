const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
require("dotenv").config();
const path = require("path");


const app = express();
const paymentRoutes = require("./routes/paymentRoutes");
require("./db/dbConnection");


app.use(cors());
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: [
          "'self'",
          "'unsafe-inline'", // allow inline scripts
          "https://checkout.razorpay.com" // allow Razorpay
        ],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:", "https:"],
        connectSrc: ["'self'", "https://*.razorpay.com"],
        frameSrc: ["'self'", "https://*.razorpay.com"],
      },
    },
  })
); 
app.use(express.json());
// app.use(express.static("public"));
app.use(express.static(path.join(__dirname, "public")));


// Routes
app.use("/", paymentRoutes);

// Server
app.listen(3000, () => console.log("🚀 Server running on http://localhost:3000"));
