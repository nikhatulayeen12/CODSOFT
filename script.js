const display = document.getElementById("display");
const keys = document.querySelector(".keys");

const OPERATORS = ["+", "-", "*", "/"];

// Append a character safely
function append(val) {
  const cur = display.value;

  // Prevent two operators in a row
  if (OPERATORS.includes(val)) {
    if (cur.length === 0) return; // no leading operator
    const last = cur.slice(-1);
    if (OPERATORS.includes(last)) {
      // replace the last operator
      display.value = cur.slice(0, -1) + val;
      return;
    }
  }

  // Avoid multiple dots in the same number segment
  if (val === ".") {
    const seg = getCurrentNumberSegment(cur);
    if (seg.includes(".")) return;
  }

  display.value += val;
}

function getCurrentNumberSegment(expr) {
  // split by operators to find the current number being typed
  const parts = expr.split(/[\+\-\*\/]/);
  return parts[parts.length - 1] || "";
}

function clearAll() {
  display.value = "";
}

function backspace() {
  display.value = display.value.slice(0, -1);
}

// Evaluate expression with basic validation
function equals() {
  const expr = display.value.trim();

  if (!expr) return;

  // Only allow digits, operators, dots, parentheses, and spaces
  if (!/^[\d+\-*/().\s]+$/.test(expr)) {
    display.value = "Error";
    return;
  }

  // Disallow trailing operator
  if (OPERATORS.includes(expr.slice(-1))) {
    display.value = "Error";
    return;
  }

  try {
    // eslint-disable-next-line no-new-func
    const result = Function(`"use strict"; return (${expr})`)();
    display.value = Number.isFinite(result) ? String(result) : "Error";
  } catch {
    display.value = "Error";
  }
}

// Click handling (event delegation)
keys.addEventListener("click", (e) => {
  const t = e.target;
  if (!(t instanceof HTMLButtonElement)) return;

  const action = t.getAttribute("data-action");
  const val = t.getAttribute("data-value");

  if (action === "clear") return clearAll();
  if (action === "backspace") return backspace();
  if (action === "equals") return equals();
  if (val) return append(val);
});

// Basic keyboard support
window.addEventListener("keydown", (e) => {
  const { key } = e;

  if ((key >= "0" && key <= "9") || key === ".") {
    append(key);
  } else if (OPERATORS.includes(key)) {
    append(key);
  } else if (key === "Enter" || key === "=") {
    e.preventDefault();
    equals();
  } else if (key === "Backspace") {
    backspace();
  } else if (key.toLowerCase() === "c") {
    // Optional: pressing 'c' clears
    clearAll();
  }
});
