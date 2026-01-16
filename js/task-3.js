const nameInput = document.querySelector("#name-input");
const nameOutput = document.querySelector("#name-output");

nameInput.addEventListener("input", (event) => {
    const valueEl = event.target.value.trim();
    console.log(valueEl);
    if (valueEl === "") {
        nameOutput.textContent = "Anonymous"
    }else{
        nameOutput.textContent = valueEl;
    }; 
});