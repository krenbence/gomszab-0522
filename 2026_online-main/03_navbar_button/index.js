const navbar = document.createElement("div");
navbar.id = "navbar";
document.body.appendChild(navbar);

const buttonBar = document.createElement("div");
buttonBar.className = "buttonbar";
navbar.appendChild(buttonBar);

const btnA = document.createElement("button");
btnA.textContent = "Class A oldala";
buttonBar.appendChild(btnA);

const btnB = document.createElement("button");
btnB.textContent = "Class B oldala";
buttonBar.appendChild(btnB);

const content = document.createElement("div");
content.textContent = "Kattints valamelyik gombra!";
navbar.appendChild(content);

btnA.addEventListener("click", () => {
    content.textContent = "ClassADiv";

    btnA.classList.add("active");
    btnB.classList.remove("active");
});

btnB.addEventListener("click", () => {
    content.textContent = "ClassBDiv";

    btnB.classList.add("active");
    btnA.classList.remove("active");
});