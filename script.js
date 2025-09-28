(function () {
  const $ = (id) => document.getElementById(id);

  const principalEl = $("principal");
  const rateEl = $("rate");
  const yearsEl = $("years");
  const freqEl = $("freq");
  const form = $("calc-form");

  const results = $("results");
  const finalAmountEl = $("finalAmount");
  const totalInterestEl = $("totalInterest");
  const formulaNoteEl = $("formulaNote");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const P = toNumber(principalEl.value);
    const rPct = toNumber(rateEl.value);
    const t = toNumber(yearsEl.value);
    const freqValue = freqEl.value;

    if (
      !isFinite(P) ||
      !isFinite(rPct) ||
      !isFinite(t) ||
      P < 0 ||
      rPct < 0 ||
      t < 0
    ) {
      showError("Please enter valid non-negative numbers.");
      return;
    }

    const r = rPct / 100;
    let A;

    if (freqValue === "continuous") {
      // Continuous compounding: A = P * e^(r * t)
      A = P * Math.exp(r * t);
      formulaNoteEl.innerHTML = `Formula: <code>A = P · e<sup>r·t</sup></code>`;
    } else {
      const n = Number(freqValue); // 1, 2, 4, 12, 52, 365
      // Discrete compounding: A = P (1 + r/n)^(n·t)
      A = P * Math.pow(1 + r / n, n * t);
      formulaNoteEl.innerHTML = `Formula: <code>A = P · (1 + r/n)<sup>n·t</sup></code> with n = ${n}`;
    }

    const interest = A - P;

    finalAmountEl.textContent = formatCurrency(A);
    totalInterestEl.textContent = formatCurrency(interest);
    results.classList.remove("hidden");
  });

  function toNumber(x) {
    const v = Number(x);
    return Number.isNaN(v) ? NaN : v;
  }

  function formatCurrency(x) {
    try {
      return new Intl.NumberFormat(undefined, {
        style: "currency",
        currency: "USD",
      }).format(x);
    } catch {
      return `$${x.toFixed(2)}`;
    }
  }

  function showError(msg) {
    results.classList.remove("hidden");
    finalAmountEl.textContent = "—";
    totalInterestEl.textContent = "—";
    formulaNoteEl.textContent = msg;
  }
})();
