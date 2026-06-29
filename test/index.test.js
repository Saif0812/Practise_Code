const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const { JSDOM } = require("jsdom");

const rootDir = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(rootDir, "To-do", "index.html"), "utf8");
const script = fs.readFileSync(path.join(rootDir, "To-do", "index.js"), "utf8");

function loadApp() {
    const dom = new JSDOM(html, {
        runScripts: "outside-only",
        url: "http://localhost/To-do/index.html"
    });

    const alerts = [];
    dom.window.alert = function alert(message) {
        alerts.push(message);
    };

    dom.window.eval(script);

    return {
        alerts,
        document: dom.window.document,
        window: dom.window
    };
}

function submitNewItem(app, value) {
    const input = app.document.getElementById("newItem");
    const form = app.document.getElementById("todoForm");

    input.value = value;
    form.dispatchEvent(new app.window.Event("submit"));
}

test("adds a trimmed item when the form is submitted, resets the input", function () {
    const app = loadApp();

    submitNewItem(app, "  buy milk  ");

    const items = app.document.querySelectorAll("#itemList li");
    assert.equal(items.length, 1);
    assert.equal(items[0].querySelector("span").textContent, "buy milk");
    assert.equal(app.document.getElementById("newItem").value, "");
});

test("does not add an empty item", function () {
    const app = loadApp();

    submitNewItem(app, "   ");

    assert.equal(app.document.querySelectorAll("#itemList li").length, 0);
    assert.deepEqual(app.alerts, []);
});

test("rejects items longer than 30 chars", function () {
    const app = loadApp();
    const input = app.document.getElementById("newItem");

    submitNewItem(app, "asdfghjklqwertyuiopzxcvbnmasdfghjkl");

    assert.equal(app.document.querySelectorAll("#itemList li").length, 0);
    assert.equal(input.value, "");
    assert.deepEqual(app.alerts, ["Item name cannot exceed 30 characters."]);
});
