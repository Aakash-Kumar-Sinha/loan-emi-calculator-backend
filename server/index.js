import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Loan EMI Backend is running!"
  });
});

// EMI calculation API
app.post("/api/calculate-emi", (req, res) => {
  try {
    const { amount, interestRate, tenure } = req.body;

    // Input validation
    if (
      amount === undefined ||
      interestRate === undefined ||
      tenure === undefined ||
      amount === "" ||
      interestRate === "" ||
      tenure === ""
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required."
      });
    }

    const principal = Number(amount);
    const annualRate = Number(interestRate);
    const years = Number(tenure);

    if (
      !Number.isFinite(principal) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(years)
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter valid numeric values."
      });
    }

    if (principal <= 0 || !Number.isSafeInteger(principal)) {
       return res.status(400).json({
        success: false,
        message: "Loan amount must be a positive whole number within the supported range."
      });
    }

    if (annualRate < 0 || annualRate > 100) {
      return res.status(400).json({
        success: false,
        message: "Interest rate must be between 0 and 100."
      });
    }

   if (!Number.isInteger(years) || years < 1 || years > 30) {
    return res.status(400).json({
        success: false,
        message: "Tenure must be a whole number between 1 and 30 years."
      });
    }

    // EMI calculation
    const months = years * 12;
    const monthlyRate = annualRate / 12 / 100;

    let emi;

    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      const factor = Math.pow(1 + monthlyRate, months);

      emi =
        (principal * monthlyRate * factor) /
        (factor - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    return res.status(200).json({
      success: true,
      message: "EMI calculated successfully.",
      data: {
        loanAmount: principal,
        interestRate: annualRate,
        tenureYears: years,
        monthlyEMI: Number(emi.toFixed(2)),
        totalInterest: Number(totalInterest.toFixed(2)),
        totalPayment: Number(totalPayment.toFixed(2))
      }
    });

  } catch (error) {
    console.error("EMI calculation error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error."
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend server running at http://localhost:${PORT}`);
});