function add(a, b) {
  return a + b;
}

document.getElementById("btn").addEventListener("click", () => {
  const a = Number(document.getElementById("a").value);
  const b = Number(document.getElementById("b").value);
  document.getElementById("result").textContent = "Result: " + add(a, b);
});
