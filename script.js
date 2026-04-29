const input = document.getElementById("hex-input");
const button = document.getElementById("add-btn");
const palette = document.getElementById("palette-grid");
const errorMsg = document.getElementById("error-message");
const counter = document.getElementById("swatch-count");

const hexRegex = /^#[0-9A-Fa-f]{6}$/;

function updateCounter() {
  const count = document.querySelectorAll(".swatch").length;
  counter.textContent = count;
}
function addSwatch() {
  const value = input.value.trim();

  if (!hexRegex.test(value)) {
    errorMsg.textContent = "Invalid hex code!";
    return;
  }

  errorMsg.textContent = "";

  const swatch = document.createElement("div");
  swatch.classList.add("swatch");
  swatch.style.backgroundColor = value;

  const label = document.createElement("span");
  label.textContent = value;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "×";
  deleteBtn.classList.add("delete-btn");

  deleteBtn.addEventListener("click", (e) => {
    e.stopPropagation(); 
    swatch.remove();
    updateCounter();
  });

  swatch.addEventListener("click", () => {
    swatch.classList.toggle("selected");
  });

  swatch.appendChild(deleteBtn);
  swatch.appendChild(label);
  palette.appendChild(swatch);

  updateCounter();
  input.value = "";
}

button.addEventListener("click", addSwatch);

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addSwatch();
  }
});