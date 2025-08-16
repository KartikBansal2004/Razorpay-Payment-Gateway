const express = require("express");
const router = express.Router();
const { createOrder, verifyPayment } = require("../controllers/paymentController");
const integration = require("../service/integration"); // <-- Your file


router.post("/create-order", createOrder);
router.post("/verify", verifyPayment);
// router.post("/pay-razor", integration.initiateSale);
// router.post("/verify-razor", integration.verifyPayment);
router.post("/webhook", express.json({ type: "*/*" }), integration.handleWebhook); // ✅ new



module.exports = router;
