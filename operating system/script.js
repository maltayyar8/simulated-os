function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "admin" && pass === "1234") {

        document.getElementById("login").classList.add("hidden");
        document.getElementById("desktop").classList.remove("hidden");

        document.body.classList.add("dark");

        // 🎧 تشغيل صوت البداية
        document.getElementById("startupSound").play();

    } else {
        alert("Wrong login!");
    }
}

/* Open apps */
function openApp(app) {
    document.getElementById(app).classList.remove("hidden");
    if (app === "clock") updateClock();
}

/* Close apps */
function closeApp(app) {
    document.getElementById(app).classList.add("hidden");
}

/* Calculator */
function calculate() {
    let input = document.getElementById("calcInput").value;
    document.getElementById("calcInput").value = eval(input);
}

/* Clock */
function updateClock() {
    let now = new Date();
    document.getElementById("time").innerText = now.toLocaleTimeString();
    setTimeout(updateClock, 1000);
}

/* Start menu */
function toggleStart() {
    document.getElementById("startMenu").classList.toggle("hidden");
}

/* Theme */
function toggleTheme() {
    document.body.classList.toggle("light");
    document.body.classList.toggle("dark");
}

/* Drag windows */
let selected, offsetX, offsetY;

function dragStart(e, el) {
    selected = el;
    offsetX = e.clientX - el.offsetLeft;
    offsetY = e.clientY - el.offsetTop;

    document.onmousemove = dragMove;
    document.onmouseup = dragEnd;
}

function dragMove(e) {
    if (selected) {
        selected.style.left = (e.clientX - offsetX) + "px";
        selected.style.top = (e.clientY - offsetY) + "px";
    }
}

function dragEnd() {
    selected = null;
    document.onmousemove = null;
}