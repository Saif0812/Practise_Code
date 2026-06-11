const form = document.getElementById("todoForm");
const input = document.getElementById("newItem");
const list = document.getElementById("itemList");

const footer = document.createElement("footer");
const year = new Date().getFullYear();

footer.textContent = `Copyright © ${year} All rights reserved.`;
document.body.appendChild(footer);

form.addEventListener("submit", eventCallSubmit);

list.addEventListener("click", eventCallClick);


function eventCallSubmit(event) {
    event.preventDefault();
    addItem();
}

function eventCallClick(event) {
    if (event.target.closest(".delete-btn")) {
        event.target.closest("li").remove();
        return;
    }

    if (event.target.closest(".edit-btn")) {
        editItem(event);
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

    const editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.innerHTML = `<img class="icon" src="./assets/icons/pencil-solid.svg" alt="edit">`;

    const span = document.createElement("span");
    span.textContent = text;

    const delBtn = document.createElement("button");
    delBtn.className = "delete-btn";
    delBtn.textContent = "✕";

    li.append(editBtn, span, delBtn);
    list.appendChild(li);

    input.value = "";
}

function editItem(event) {

    const li = event.target.closest("li");
    const span = li.querySelector("span");
    const originalText = span.textContent;

    const input = document.createElement("input");
    input.value = originalText;

    span.replaceWith(input);
    input.focus();

    // Save on blur
    input.addEventListener("blur", save);

    // Save on Enter, Cancel on Escape
    input.addEventListener("keydown", eventCallKeydown);

    // Save logic (shared by blur + Enter)
    function save() {
        const newValue = input.value.trim();

        if (newValue.length > 30) {
            alert("Item name cannot exceed 30 characters.");
            input.replaceWith(span); // revert
            return;
        }

        if (!newValue) {
            input.replaceWith(span); // revert to original
            return;
        }

        span.textContent = newValue;
        input.replaceWith(span);
    }

    function eventCallKeydown(event) {
        if (event.key === "Enter") {
            input.blur(); // triggers save()
        }

        if (event.key === "Escape") {
            input.removeEventListener("blur", save); // <— prevent double replace
            cancel();
        }
    }

    // Cancel logic (Escape key)
    function cancel() {
        input.replaceWith(span); // revert
    }


}
