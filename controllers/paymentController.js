const db = require("../db/dbConnection");
const razorpayService = require("../service/razorpayService");

exports.createOrder = async (req, res) => {
  const { amount } = req.body;
  try {
    const order = await razorpayService.createOrder(amount);
    const query = `
      INSERT INTO orders (order_id, Currency, Amount, Created_At, Payment_Status)
      VALUES (?, ?, ?, NOW(), ?)
    `;
    const values = [order.id, order.currency, order.amount, "Pending"];
    db.query(query, values, (err, result) => {
      if (err) {
        console.error("❌ DB Insert Error:", err);
        return res.status(500).send("Database error");
      }
      res.json(order);
    });
  } catch (err) {
    console.error("❌ Razorpay Error:", err);
    res.status(500).send("Payment failed");
  }
};

exports.verifyPayment = async (req, res) => {
  const { razorpay_payment_id } = req.body;
  try {
    const payment = await razorpayService.fetchPayment(razorpay_payment_id);
    console.log("🔍 Payment fetched:", payment);

    if (payment.status === "captured") {
      const query = `
        UPDATE orders
        SET Payment_status = 'Paid', Created_at = NOW(), Amount = ?
        WHERE order_id = ?
      `;
      db.query(query, [payment.amount, payment.order_id], (err) => {
        if (err) {
          console.error("❌ DB Update Error:", err);
          return res.status(500).json({ success: false, message: "DB update failed" });
        }
        res.json({
          success: true,
          message: "✅ Payment verified",
          paymentDetails: {
            amount: payment.amount / 100,
            orderID: payment.id,
            currency: payment.currency,
            status: payment.status,
            method: payment.method,
            email: payment.email,
            contact: payment.contact,
          },
        });
      });
    } else {
      res.status(400).json({
        success: false,
        message: "❌ Payment not captured",
        status: payment.status,
      });
    }
  } catch (err) {
    console.error("❌ Razorpay API Error:", err);
    res.status(500).json({ success: false, message: "API error", error: err.message });
  }
};
