const form = document.querySelector(".login-form");

form.addEventListener("submit", handleSubmit);

function handleSubmit(event) {
    event.preventDefault();
    const elements = event.target.elements;
    const infoUser = {
        email: elements.email.value.trim(),
        password: elements.password.value.trim()
    }
    if (infoUser.email === "" || infoUser.password === ""){
        return alert('All form fields must be filled in');
    }
    console.log(infoUser);
    form.reset()
}
