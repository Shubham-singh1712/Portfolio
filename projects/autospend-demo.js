/**
 * PHASE 7 — AUTOSPEND AI ILLUSTRATIVE RECEIPT & AI REVIEW DEMO
 * 100% client-side using canned sample data. Zero external API calls or keys.
 * Clearly labeled as an illustrative workflow demonstration.
 */

(function () {
  const SAMPLES = [
    {
      id: "upi",
      label: "01 · UPI Payment Text",
      inputType: "Payment Screenshot Text",
      rawTitle: "UPI Transfer Capture",
      rawLines: [
        "Paid to: BLINKIT GROCERY",
        "Amount: Rs. 340.00",
        "UPI Ref: 609281741022",
        "Date: 12 Jun 2026, 09:42 PM",
        "Status: Completed"
      ],
      parsed: {
        vendor: "Blinkit Grocery",
        amount: "₹340",
        category: "Groceries",
        confidence: "High (Structured Match)",
        routeStatus: "Committed to autospend.db",
        needsReview: false
      },
      jsonPreview: `{
  "vendor": "Blinkit Grocery",
  "amount_inr": 340,
  "category": "Groceries",
  "source": "upi_screenshot",
  "status": "committed"
}`
    },
    {
      id: "receipt",
      label: "02 · Noisy Café Receipt",
      inputType: "Thermal Receipt OCR",
      rawTitle: "Thermal Bill OCR Output (Unverified Total)",
      rawLines: [
        "CAFE BRU - TABLE 04",
        "COLD COFFEE x2 ...... 220",
        "TOAST ............... 40",
        "SUBTOTAL 260 | CGST 6.50 | SGST 6.50",
        "ROUND TOTAL ......... 273?"
      ],
      parsed: {
        vendor: "Cafe Bru",
        amount: "₹273",
        category: "Food & Dining",
        confidence: "Medium (Multiple Totals Found)",
        routeStatus: "Held in AI Review Queue",
        needsReview: true
      },
      jsonPreview: `{
  "vendor": "Cafe Bru",
  "amount_inr": 273,
  "category": "Food & Dining",
  "source": "receipt_ocr",
  "status": "pending_ai_review"
}`
    },
    {
      id: "note",
      label: "03 · Natural-Language Note",
      inputType: "Plain-English Expense Note",
      rawTitle: "Quick Text Input",
      rawLines: [
        "\"Paid 120 for auto back to hostel and 850 for metro pass\""
      ],
      parsed: {
        vendor: "Metro Pass + Auto Ride",
        amount: "₹970 (Split: ₹850 + ₹120)",
        category: "Transport",
        confidence: "High (2 Line Items Parsed)",
        routeStatus: "Committed to autospend.db",
        needsReview: false
      },
      jsonPreview: `[
  { "vendor": "Metro Pass", "amount_inr": 850, "category": "Transport" },
  { "vendor": "Auto Ride",  "amount_inr": 120, "category": "Transport" }
]`
    }
  ];

  let activeId = SAMPLES[0].id;
  let approvedReceipt = false;

  window.initAutoSpendDemo = function () {
    const mount = document.getElementById("autospend-interactive-demo");
    if (!mount) return;
    renderDemo(mount);
  };

  document.addEventListener("DOMContentLoaded", () => {
    window.initAutoSpendDemo();
  });

  function renderDemo(mount) {
    const sample = SAMPLES.find((s) => s.id === activeId) || SAMPLES[0];
    const isApproved = sample.id === "receipt" && approvedReceipt;
    const displayStatus = isApproved
      ? "Approved by User -> Committed to autospend.db"
      : sample.parsed.routeStatus;

    mount.innerHTML = `
      <div class="as-demo-shell">
        <div class="as-demo-header">
          <div>
            <span class="cs-block-label" style="margin-bottom: 0.2rem;">Interactive Product Walkthrough // Canned Sample Data</span>
            <h2 class="cs-block-heading" style="margin-bottom: 0.25rem;">Try AutoSpend's Extraction &amp; AI Review Flow</h2>
            <p style="font-size: 0.86rem; color: var(--ds-light-muted);">
              Illustrative demonstration using static sample inputs. No real financial transactions or external API calls take place.
            </p>
          </div>
          <span class="as-demo-pill">Offline Demo · Static Samples</span>
        </div>

        <div class="as-demo-tabs" role="tablist" aria-label="Sample expense inputs">
          ${SAMPLES.map(
            (s) => `
            <button type="button" class="as-demo-tab ${s.id === sample.id ? "is-active" : ""}" data-demo-sample="${s.id}" role="tab" aria-selected="${s.id === sample.id}">
              ${s.label}
            </button>
          `
          ).join("")}
        </div>

        <div class="as-demo-grid">
          <!-- Left: Raw Sample Input -->
          <div class="as-demo-pane">
            <div class="as-demo-pane-label">INPUT SOURCE // ${sample.inputType.toUpperCase()}</div>
            <h3 style="font-family: var(--ds-font-display); font-size: 1.05rem; margin-bottom: 0.65rem;">${sample.rawTitle}</h3>
            <pre class="as-demo-raw">${sample.rawLines.join("\n")}</pre>
          </div>

          <!-- Right: Structured Output & Review Gate -->
          <div class="as-demo-pane as-demo-output">
            <div class="as-demo-pane-label">EXTRACTED LEDGER RECORD // SQLITE SCHEMA</div>
            <div class="as-demo-fields">
              <div class="as-demo-field"><span>Vendor</span><strong>${sample.parsed.vendor}</strong></div>
              <div class="as-demo-field"><span>Amount</span><strong>${sample.parsed.amount}</strong></div>
              <div class="as-demo-field"><span>Category</span><strong>${sample.parsed.category}</strong></div>
              <div class="as-demo-field"><span>Confidence</span><strong>${sample.parsed.confidence}</strong></div>
            </div>

            <div class="as-demo-status ${sample.parsed.needsReview && !isApproved ? "is-review" : "is-committed"}">
              <span><strong>Routing:</strong> ${displayStatus}</span>
              ${
                sample.parsed.needsReview && !isApproved
                  ? `<button type="button" class="ds-btn ds-btn-primary-dark" id="as-approve-btn" style="padding: 0.38rem 0.75rem; font-size: 0.74rem;">Approve &amp; Commit ✓</button>`
                  : ""
              }
            </div>

            <pre class="as-demo-json" aria-label="Structured JSON preview">${sample.jsonPreview}</pre>
          </div>
        </div>
      </div>
    `;

    mount.querySelectorAll("[data-demo-sample]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeId = btn.getAttribute("data-demo-sample");
        renderDemo(mount);
      });
    });

    const approveBtn = document.getElementById("as-approve-btn");
    if (approveBtn) {
      approveBtn.addEventListener("click", () => {
        approvedReceipt = true;
        renderDemo(mount);
      });
    }
  }
})();
