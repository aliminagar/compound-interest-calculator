# Compound Interest Calculator

A tiny web app that computes compound interest using the standard formulas for discrete and continuous compounding.

## screenshot

![App Screenshot](Screenshot_Calculator.png)
![App Screenshot](https://github.com/aliminagar/compound-interest-calculator/blob/main/Screenshot_Calculator.png?raw=true)

## Features

- Discrete compounding (annually, semiannually, quarterly, monthly, weekly, daily)
- Continuous compounding (`A = P · e^(r·t)`)
- Instant results with final amount and total interest
- No build tools: just open `index.html` in your browser

## Formulae

- **Discrete:** `A = P · (1 + r/n)^(n·t)`
- **Continuous:** `A = P · e^(r·t)`

Where:

- `P` = principal
- `r` = annual interest rate as a decimal (e.g., 5% → 0.05)
- `n` = compounds per year
- `t` = years
- `A` = final amount

## Getting Started

1. 1. Clone or download this folder.
   ```bash
   git clone https://github.com/aliminagar/compound-interest-calculator.git
   ```
2. Open `index.html` in your browser (or use the VS Code “Live Server” extension).
3. Enter principal, rate, years, and compounding frequency. Click **Calculate**.

## Development Tips

- Customize styles in `style.css`.
- Extend logic in `script.js` (e.g., add monthly contributions or an amortization table).
- If you use Git:
  ```bash
  git init
  git add .
  git commit -m "Initial commit: compound interest calculator"
  ```
