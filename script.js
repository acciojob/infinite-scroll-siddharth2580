const list = document.getElementById("infi-list");
let itemCount = 0;

function addItems(count) {
  if (!list) return;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    itemCount += 1;
    const li = document.createElement("li");
    li.textContent = `Item ${itemCount}`;
    fragment.appendChild(li);
  }

  list.appendChild(fragment);
}

// Add 10 initial list items by default
addItems(10);

// Add 2 more items when the user reaches the bottom of #infi-list
if (list) {
  list.addEventListener("scroll", () => {
    if (list.scrollTop + list.clientHeight >= list.scrollHeight - 2) {
      addItems(2);
    }
  });
}