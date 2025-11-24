import React, { useState } from "react";

const PaymentPage = ({ rental, onBack, onComplete }) => {
  const [method, setMethod] = useState("card"); 
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [upiId, setUpiId] = useState("");
  const [bank, setBank] = useState("");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);

  const formatINR = (amount) => {
    try {
      return "₹" + new Intl.NumberFormat("en-IN").format(amount);
    } catch {
      return "₹" + amount;
    }
  };

  const simpleCardValid = () => {
    const cc = cardNumber.replace(/\s+/g, "");
    const okNumber = /^\d{12,19}$/.test(cc);
    const okName = cardName.trim().length >= 2;
    const okExpiry = /^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(expiry);
    const okCvv = /^\d{3,4}$/.test(cvv);
    return okNumber && okName && okExpiry && okCvv;
  };
  const simpleUpiValid = () => upiId.trim().length >= 5 && upiId.includes("@");
  const simpleNetbankValid = () => bank.trim().length >= 3;

  if (!rental) {
    return (
      <div className="payment-empty">
        <p>No rental selected. Go back to shop.</p>
        <button className="btn ghost" onClick={onBack}>
          Back
        </button>
        <style>{styles}</style>
      </div>
    );
  }

  const handlePay = (e) => {
    e.preventDefault();
    setError(null);

    let valid = false;
    if (method === "card") valid = simpleCardValid();
    if (method === "upi") valid = simpleUpiValid();
    if (method === "netbank") valid = simpleNetbankValid();

    if (!valid) {
      setError("Please enter valid payment details for the selected method.");
      return;
    }

    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      const orderId = "ORD" + Date.now();
      if (typeof onComplete === "function") {
        onComplete({ status: "success", orderId, rental });
      }
    }, 1400);
  };

  return (
    <div className="payment-page">
      <div className="payment-container">
        <div className="left">
          <button className="back" onClick={onBack} disabled={processing}>
            ← Back
          </button>

          <h2>Checkout — Rent</h2>
          <p className="subtitle">You're renting <strong>{rental.title}</strong> for <strong>{rental.days}</strong> day(s).</p>

          <form className="payment-form" onSubmit={handlePay}>
            <div className="methods">
              <label className={`method ${method === "card" ? "active" : ""}`}>
                <input type="radio" name="method" value="card" checked={method === "card"} onChange={() => setMethod("card")} />
                Card
              </label>
              <label className={`method ${method === "upi" ? "active" : ""}`}>
                <input type="radio" name="method" value="upi" checked={method === "upi"} onChange={() => setMethod("upi")} />
                UPI
              </label>
              <label className={`method ${method === "netbank" ? "active" : ""}`}>
                <input type="radio" name="method" value="netbank" checked={method === "netbank"} onChange={() => setMethod("netbank")} />
                Netbanking
              </label>
            </div>

            {method === "card" && (
              <div className="card-grid">
                <label>
                  Cardholder name
                  <input value={cardName} onChange={(e) => setCardName(e.target.value)} placeholder="Name on card" disabled={processing} />
                </label>
                <label>
                  Card number
                  <input value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} placeholder="4111 1111 1111 1111" disabled={processing} />
                </label>
                <div className="two-col">
                  <label>
                    Expiry (MM/YY)
                    <input value={expiry} onChange={(e) => setExpiry(e.target.value)} placeholder="MM/YY" disabled={processing} />
                  </label>
                  <label>
                    CVV
                    <input value={cvv} onChange={(e) => setCvv(e.target.value)} placeholder="123" disabled={processing} />
                  </label>
                </div>
              </div>
            )}

            {method === "upi" && (
              <label>
                UPI ID
                <input value={upiId} onChange={(e) => setUpiId(e.target.value)} placeholder="alice@upi" disabled={processing} />
              </label>
            )}

            {method === "netbank" && (
              <label>
                Bank name / identifier
                <input value={bank} onChange={(e) => setBank(e.target.value)} placeholder="Select or type bank" disabled={processing} />
              </label>
            )}

            {error && <div className="error">{error}</div>}

            <div className="form-actions">
              <button type="submit" className="btn primary" disabled={processing}>
                {processing ? "Processing…" : `Pay ${formatINR(rental.totalAmount)}`}
              </button>
              <button type="button" className="btn ghost" onClick={onBack} disabled={processing}>
                Cancel
              </button>
            </div>
          </form>
        </div>

        <aside className="right">
          <div className="order-card">
            <h3>Order Summary</h3>
            <div className="order-row">
              <img src={rental.image} alt={rental.title} />
              <div className="order-info">
                <div className="title">{rental.title}</div>
                <div className="meta">{rental.days} day(s) × {formatINR(rental.rentPerDay)}</div>
              </div>
            </div>

            <hr />

            <div className="prices">
              <div className="line">
                <span>Subtotal</span>
                <span>{formatINR(rental.rentPerDay * rental.days)}</span>
              </div>
              <div className="line small">
                <span>Security deposit</span>
                <span>{formatINR(Math.round((rental.rentPerDay * rental.days) * 0.15))}</span>
              </div>
              <div className="line total">
                <strong>Total</strong>
                <strong>{formatINR(rental.totalAmount)}</strong>
              </div>
            </div>

            <div className="help">
              <small>Payments are simulated. Integrate your real gateway (Razorpay/Stripe/Paytm/CCAvenue) where `onComplete` is called.</small>
            </div>
          </div>
        </aside>
      </div>

      <style>{styles}</style>
    </div>
  );
};

export default PaymentPage;

const styles = `
.payment-page {
  padding: 24px;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
  color: #111827;
}
.payment-container {
  max-width: 1100px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 20px;
  align-items: start;
}
.left {
  background: #fff;
  padding: 18px;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(2,6,23,0.06);
}
.right {
  position: sticky;
  top: 24px;
}
.back {
  background: transparent;
  border: none;
  color: #374151;
  cursor: pointer;
  margin-bottom: 8px;
  font-size: 0.95rem;
}
.subtitle {
  color: #374151;
  margin-top: 0;
  margin-bottom: 16px;
}
.payment-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.methods {
  display: flex;
  gap: 10px;
  margin-bottom: 8px;
}
.method {
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  background: #fafafa;
}
.method input { cursor: pointer; }
.method.active {
  background: linear-gradient(90deg, #ecfeff, #f0f9ff);
  border-color: #bae6fd;
}
.card-grid label,
.payment-form > label {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.card-grid { display: flex; flex-direction: column; gap: 10px; }
.two-col { display: grid; grid-template-columns: 1fr 120px; gap: 10px; }
input[type="text"], input[type="number"], input[type="tel"], input[type="password"] {
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  font-size: 0.95rem;
}
.form-actions { display:flex; gap: 10px; margin-top: 6px; }
.btn {
  padding: 10px 14px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-weight: 600;
}
.btn.primary { background: #0b78d1; color: white; }
.btn.ghost { background: transparent; border: 1px solid #e5e7eb; color: #111827; }

.order-card {
  background: #fff;
  padding: 14px;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(2,6,23,0.06);
}
.order-card h3 { margin-top: 0; }
.order-row { display:flex; gap: 12px; align-items: center; }
.order-row img { width: 72px; height: 72px; object-fit: cover; border-radius: 8px; background: #f7f7f9; padding: 6px; }
.order-info .title { font-weight: 600; }
.order-info .meta { color: #6b7280; font-size: 0.9rem; }

.prices { margin-top: 10px; }
.prices .line { display:flex; justify-content:space-between; padding: 6px 0; }
.prices .small { color: #6b7280; font-size: 0.9rem; }
.prices .total { border-top: 1px dashed #e5e7eb; padding-top: 10px; margin-top: 10px; }

.error {
  background: #fee2e2;
  color: #991b1b;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid #fecaca;
}

.payment-empty {
  padding: 40px;
  text-align: center;
}
.payment-empty .btn { margin-top: 12px; }

/* Responsive */
@media (max-width: 980px) {
  .payment-container { grid-template-columns: 1fr; padding: 12px; }
  .right { position: static; order: 2; }
}
`;
