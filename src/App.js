import React, { useState } from "react";

function App() {
  const [baseTariff, setBaseTariff] = useState("");
  const [advanceAmount, setAdvanceAmount] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [paymentDate, setPaymentDate] = useState("");
  const [lastDate, setLastDate] = useState("");

  const [houseTax, setHouseTax] = useState(0);
  const [drainageTax, setDrainageTax] = useState(0);
  const [maintenanceTax, setMaintenanceTax] = useState(0);
  const [totalTax, setTotalTax] = useState(0);

  const [discount, setDiscount] = useState(0);
  const [totalBill, setTotalBill] = useState(0);
  const [finalBill, setFinalBill] = useState(0);

  // a) Calculate Taxes
  const calculateTax = () => {
    const bt = parseFloat(baseTariff) || 0;

    const ht = 0.1 * bt;
    const dt = 0.06 * (bt + ht);
    const mt = 0.05 * bt;

    const taxTotal = bt + ht + dt + mt;

    setHouseTax(ht);
    setDrainageTax(dt);
    setMaintenanceTax(mt);
    setTotalTax(taxTotal);

    setTotalBill(taxTotal - (parseFloat(advanceAmount) || 0));
    setFinalBill(taxTotal - (parseFloat(advanceAmount) || 0));
  };

  // b) Check Discount
  const checkDiscount = () => {
    let discPercent = 0;
    if (totalTax >= 100 && totalTax <= 4000) {
      discPercent = 5;
    } else if (totalTax >= 4001 && totalTax <= 5000) {
      discPercent = 10;
    } else if (totalTax >= 5001 && totalTax <= 6000) {
      discPercent = 12;
    } else if (totalTax >= 6001 && totalTax <= 7000) {
      discPercent = 14;
    }

    const discAmount = (discPercent / 100) * totalTax;
    const newBill = totalBill - discAmount;

    setDiscount(discAmount);
    setFinalBill(newBill);
  };

  // c) Check Payment with Fine
  const checkPayment = () => {
    if (!paymentDate || !lastDate) {
      alert("Enter Payment Date and Last Date!");
      return;
    }

    const pay = new Date(paymentDate);
    const last = new Date(lastDate);

    if (pay < last) {
      alert("Payment Date must be later than Last Date of Payment!");
      return;
    }

    const diffDays = Math.floor((pay - last) / (1000 * 60 * 60 * 24));
    let finePercent = 0;

    if (diffDays < 30) {
      finePercent = 10;
    } else if (diffDays >= 31 && diffDays <= 60) {
      finePercent = 15;
    } else if (diffDays > 60) {
      finePercent = 25;
    }

    const fineAmount = (finePercent / 100) * (finalBill || totalBill);
    const finalAmount = (finalBill || totalBill) + fineAmount;

    setFinalBill(finalAmount);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Corporation Tax Bill Calculator</h2>

      <div style={{ marginBottom: "10px" }}>
        <label style={{ marginRight: "10px" }}>Customer ID:</label>
        <input
          type="text"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          style={{ marginLeft: "10px" }}
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label style={{ marginRight: "10px" }}>Base Tariff:</label>
        <input
          type="number"
          value={baseTariff}
          onChange={(e) => setBaseTariff(e.target.value)}
          style={{ marginLeft: "10px" }}
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label style={{ marginRight: "10px" }}>Advance Amount:</label>
        <input
          type="number"
          value={advanceAmount}
          onChange={(e) => setAdvanceAmount(e.target.value)}
          style={{ marginLeft: "10px" }}
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label style={{ marginRight: "10px" }}>Payment Date:</label>
        <input
          type="date"
          value={paymentDate}
          onChange={(e) => setPaymentDate(e.target.value)}
          style={{ marginLeft: "10px" }}
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label style={{ marginRight: "10px" }}>Last Date of Payment:</label>
        <input
          type="date"
          value={lastDate}
          onChange={(e) => setLastDate(e.target.value)}
          style={{ marginLeft: "10px" }}
        />
      </div>

      <br />

      <button onClick={calculateTax}>Calculate Tax</button>
      <button onClick={checkDiscount} style={{ marginLeft: "10px" }}>
        Check Discount
      </button>
      <button onClick={checkPayment} style={{ marginLeft: "10px" }}>
        Check Payment
      </button>

      <h3>Results:</h3>
      <p>House Tax: {houseTax.toFixed(2)}</p>
      <p>Drainage Tax: {drainageTax.toFixed(2)}</p>
      <p>Maintenance Tax: {maintenanceTax.toFixed(2)}</p>
      <p>Total Tax: {totalTax.toFixed(2)}</p>
      <p>Discount: {discount.toFixed(2)}</p>
      <p>Total Bill (After Advance/Discount/Fine): {finalBill.toFixed(2)}</p>
    </div>
  );
}

export default App;
