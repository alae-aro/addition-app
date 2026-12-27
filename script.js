function add(a, b) {
  return a + b;
}

// Runs only in the browser
if (typeof document !== "undefined") {
  document.getElementById("btn").addEventListener("click", () => {
    const a = Number(document.getElementById("a").value);
    const b = Number(document.getElementById("b").value);
    document.getElementById("result").textContent = "Result: " + add(a, b);
  });
}

// Runs only in Node (for the tests)
if (typeof module !== "undefined") {
  module.exports = { add };
}