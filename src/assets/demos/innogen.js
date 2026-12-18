const rows = document.querySelector("#rows");
const buttons = [...rows.querySelectorAll("button")];
const approved = new Set();
function render() {
  document.querySelector("#approved").textContent = approved.size;
  document.querySelector("#pending").textContent =
    buttons.length - approved.size;
  document.querySelector("#bar").style.width =
    (100 * approved.size) / buttons.length + "%";
  for (const button of buttons) {
    const active = approved.has(button);
    button.classList.toggle("ok", active);
    button.textContent = active ? rows.dataset.undo : rows.dataset.approve;
  }
}
function reset() {
  approved.clear();
  if (buttons[2]) approved.add(buttons[2]);
  render();
}
for (const button of buttons)
  button.addEventListener("click", () => {
    if (approved.has(button)) approved.delete(button);
    else approved.add(button);
    render();
  });
document.querySelector("#reset").addEventListener("click", reset);
reset();
