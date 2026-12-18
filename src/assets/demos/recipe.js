const slider = document.querySelector("#slider");
const parts = document.querySelectorAll("[data-percent]");
function updateBatch() {
  const size = slider.valueAsNumber;
  document.querySelector("#kg").textContent = size + " kg";
  document.querySelector("#total").textContent = size + " kg";
  for (const part of parts)
    part.textContent = (size * Number(part.dataset.percent)) / 100 + " kg";
}
slider.addEventListener("input", updateBatch);
updateBatch();
