const root = document.querySelector(".academy");
const basket = new Set();
function show(id) {
  for (const panel of root.querySelectorAll("[data-panel]"))
    panel.hidden = panel.id !== id;
  root
    .querySelector("[data-panel]:not([hidden]) h3")
    .focus({ preventScroll: true });
}
function updateBasket() {
  let hours = 0;
  for (const row of root.querySelectorAll("[data-course]")) {
    row.hidden = !basket.has(row.dataset.course);
    if (!row.hidden) hours += Number(row.dataset.hours);
  }
  for (const button of root.querySelectorAll("[data-add]"))
    button.hidden = basket.has(button.dataset.add);
  for (const button of root.querySelectorAll("[data-added]"))
    button.hidden = !basket.has(button.dataset.added);
  root.querySelector("#count").textContent = basket.size;
  root.querySelector("#empty").hidden = basket.size > 0;
  root.querySelector("#duration").hidden = !basket.size;
  root.querySelector("#hours").textContent = hours;
  show("basket");
}
function filterCourses(category) {
  for (const option of root.querySelectorAll("[data-filter]"))
    option.setAttribute("aria-pressed", option.dataset.filter === category);
  for (const course of root.querySelectorAll("[data-category]"))
    course.hidden = Boolean(category) && course.dataset.category !== category;
}
root.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const { view, filter, add, remove } = button.dataset;
  if (view) return show(view);
  if (filter !== undefined) return filterCourses(filter);
  if (add) basket.add(add);
  if (remove) basket.delete(remove);
  updateBasket();
});
