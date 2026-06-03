let button = document.querySelector("button");
let input = document.querySelector("input");
let ul = document.querySelector('ul');

button.addEventListener("click", e => {
    if (input.value) {
        let listel = document.createElement("li");
        listel.textContent = input.value;
        ul.append(listel);
        input.value = '';
    }
    else { return; }
})

input.addEventListener("keydown", e => {
    if (e.key == "Enter" && input.value) {
        let listel = document.createElement("li");
        listel.textContent = input.value;
        ul.append(listel);
        input.value = '';
    }
})

ul.addEventListener("click", e => {
    if (e.target.localName == "li") { e.target.remove() }
})