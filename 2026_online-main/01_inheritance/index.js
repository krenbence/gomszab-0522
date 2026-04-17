class ParentViewElementClass {
    constructor(id) {
        this.id = id;
        this.div = document.createElement("div");
        this.div.classList.add("card");

        this.head = document.createElement("div");
        this.head.classList.add("head");
        this.head.innerText = "id: " + this.id;

        this.body = document.createElement("div");
        this.body.classList.add("body");

        this.div.appendChild(this.head);
        this.div.appendChild(this.body);
    }

    getDiv() {
        return this.div;
    }

    appendTo(parent) {
        parent.appendChild(this.div);
    }
}

class ClassA extends ParentViewElementClass {
    constructor(id) {
        super(id);
        this.body.innerText = "ChildA";
    }
}

class ClassB extends ParentViewElementClass {
    constructor(id) {
        super(id);
        this.body.innerText = "ChildB";
    }
}

class SimpleClass {
    constructor() {
        this.container = document.createElement("div");

        const childA = new ClassA("child");
        const childB = new ClassB("childB");

        childA.appendTo(this.container);
        childB.appendTo(this.container);
    }

    render(parent) {
        parent.appendChild(this.container);
    }
}


const app = new SimpleClass();
app.render(document.body);