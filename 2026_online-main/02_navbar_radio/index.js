const navbar = document.createElement("div");
navbar.id = "navbar";
document.body.appendChild(navbar);

const radioA = document.createElement("input");
radioA.type = "radio";
radioA.name = "tab";
radioA.id = "classA";
radioA.checked = true;
navbar.appendChild(radioA);

const labelA = document.createElement("label");
labelA.htmlFor = "classA";
labelA.textContent = "ClassA oldala";
navbar.appendChild(labelA);


const radioB = document.createElement("input");
radioB.type = "radio";
radioB.name = "tab";
radioB.id = "classB";
navbar.appendChild(radioB);

const labelB = document.createElement("label");
labelB.htmlFor = "classB";
labelB.textContent = "ClassB oldala";
navbar.appendChild(labelB);


const classADiv = document.createElement("div");
classADiv.textContent = "ClassADiv";
document.body.appendChild(classADiv);

const classBDiv = document.createElement("div");
classBDiv.textContent = "ClassBDiv";
classBDiv.classList.add("hidden");
document.body.appendChild(classBDiv);

radioA.addEventListener("change", () => {
    if (radioA.checked) {
        classADiv.classList.remove("hidden");
        classBDiv.classList.add("hidden");
    }
});

radioB.addEventListener("change", () => {
    if (radioB.checked) {
        classBDiv.classList.remove("hidden");
        classADiv.classList.add("hidden");
    }
});