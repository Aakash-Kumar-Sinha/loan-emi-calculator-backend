# Loan EMI Calculator – Full Stack Application

A responsive **Loan EMI Calculator** built using **React.js, Node.js, and Express.js**. The application allows users to enter loan details and calculate their monthly EMI, total interest payable, and total repayment amount.

---

## 🚀 Features

- Calculate monthly loan EMI.
- Calculate total interest payable.
- Calculate total repayment amount.
- Input validation on both frontend and backend.
- REST API for EMI calculations.
- Responsive and user-friendly interface.
- Error handling for invalid requests.

---

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- CSS
- Vite

### Backend
- Node.js
- Express.js
- CORS
- Nodemon

---

## 📁 Project Structure

```text
loan-emi-calculator/
│
├── public/
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── server/
│   └── index.js
│
├── package.json
├── package-lock.json
├── index.html
├── .gitignore
└── README.md
```

---

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Aakash-Kumar-Sinha/loan-emi-calculator-backend.git
cd loan-emi-calculator
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Backend Server

```bash
npm run server:dev
```

**Backend runs at:**

`http://localhost:5000`

### 4. Start the Frontend

Open a second terminal and run:

```bash
npm run dev
```

**Frontend runs at:**

`http://localhost:5173`

---

## 📡 API Documentation

### 1. Health Check

**Endpoint:** `GET /api/health`

Checks whether the backend server is running.

### 2. Calculate EMI

**Endpoint:** `POST /api/calculate-emi`

**Request Body:**

```json
{
  "amount": 500000,
  "interestRate": 10,
  "tenure": 5
}
```

**Successful Response:**

```json
{
  "success": true,
  "message": "EMI calculated successfully.",
  "data": {
    "loanAmount": 500000,
    "interestRate": 10,
    "tenureYears": 5,
    "monthlyEMI": 10623.52,
    "totalInterest": 137411.2,
    "totalPayment": 637411.2
  }
}
```

---

## ✅ Input Validation

The backend validates the following:

- Loan amount must be a positive whole number.
- Interest rate must be between 0% and 100%.
- Tenure must be a whole number between 1 and 30 years.
- All required fields must be provided.
- Inputs must contain valid numeric values.

---

## 🧮 EMI Formula

The EMI is calculated using the following formula:

**EMI = P × R × (1 + R)^n / ((1 + R)^n - 1)**

**Where:**

- **P** = Principal loan amount
- **R** = Monthly interest rate
- **n** = Total number of monthly installments

For a zero-interest loan, EMI is calculated as the principal amount divided by the total number of monthly installments.

---

## 👨‍💻 Author

Aakash Kumar Sinha