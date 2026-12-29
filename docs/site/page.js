// The four pictures of “From reading to the finished sentence”.
const tabs = [...document.querySelectorAll("[role=tab]")];
const picture = document.getElementById("picture");
const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

function pick(tab) {
  for (const other of tabs) {
    other.setAttribute("aria-selected", String(other === tab));
    other.tabIndex = other === tab ? 0 : -1;
  }
  for (const part of picture.children) {
    const file = `site/${tab.dataset.name}-${part.dataset.kind}.png`;
    part[part.matches("img") ? "src" : "srcset"] = file;
  }
  picture.querySelector("img").alt = tab.dataset.alt;
  document.getElementById("shot").setAttribute("aria-labelledby", tab.id);
}
for (const [n, tab] of tabs.entries()) {
  tab.addEventListener("click", () => pick(tab));
  tab.addEventListener("keydown", (event) => {
    if (!step[event.key]) return;
    event.preventDefault();
    const next = tabs[(n + step[event.key] + tabs.length) % tabs.length];
    pick(next);
    next.focus();
  });
}
