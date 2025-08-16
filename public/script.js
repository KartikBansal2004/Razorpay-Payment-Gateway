document.addEventListener("DOMContentLoaded", function () {
  const payBtn = document.getElementById("payBtn");

  if (payBtn) {
    payBtn.addEventListener("click", async function () {
      const res = await fetch("/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: 500 })
      });

      const order = await res.json();

      const options = {
        key: "rzp_test_j3dYWKRUu4qxU8",
        amount: order.amount,
        currency: order.currency,
        name: "CodeMaster Academy",
        description: "Course Purchase",
        order_id: order.id,

      handler: function (response) {
  console.log("📦 Razorpay Response:", response);
  
  fetch("/verify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ razorpay_payment_id: response.razorpay_payment_id })
  })
  .then(res => res.json())
  .then(data => {
    console.log("🔁 VERIFY RESPONSE:", data); 
    
    if (data.success === true) {
      const payment = data.paymentDetails;

      alert(
        "✅ Payment Successful!\n" +
        // "payment_id: " + payment.payment_id + "\n" +
        // "order_id: " + payment.order_id + "\n" +
        "amount: ₹" + payment.amount + "\n" +
        "method: " + payment.method.toUpperCase()
      );
    } else {
      alert("❌ Payment verification failed.\nReason: " + data.message);
    }
  })
  .catch(err => {
    alert("❌ Payment succeeded, but server verification failed.");
    console.error("Verification Error:", err);
  });
}
,  


        modal: {
          ondismiss: function () {
            alert("⚠️ Payment was cancelled or failed.");
          }
        },
        prefill: {
          name: "Test User",
          email: "user@example.com",
          contact: "9876543210"
        },
        theme: {
          color: "#3399cc"
        }
      };

      const rzp = new Razorpay(options);
      rzp.open();
    });
  }
});
