const form = document.getElementById("todoForm");
const input = document.getElementById("newItem");
const list = document.getElementById("itemList");

const footer = document.createElement("footer");
const year = new Date().getFullYear();

footer.textContent = `Copyright © ${year} All rights reserved.`;
document.body.appendChild(footer);

form.addEventListener("submit", eventCallSubmit);

list.addEventListener("click", eventCallDelete);

function eventCallSubmit(event) {
    event.preventDefault();
    addItem();
}

function eventCallDelete(event) {
    if (event.target.classList.contains("delete-btn")) {
        event.target.parentElement.remove();
    }
}

function addItem() {

    const text = input.value.trim();

    if (text.length > 30) {
       alert("Item name cannot exceed 30 characters.");
        input.value = "";
        return;
    }

    if (!text)
        return;

    const li = document.createElement("li");

    li.innerHTML = `
    <span>${text}</span>
    <button class="delete-btn">✕</button>
  `;

    list.appendChild(li);
    input.value = "";
}
