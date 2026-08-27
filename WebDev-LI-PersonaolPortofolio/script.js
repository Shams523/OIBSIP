let name = document.getElementById("name");
let email = document.getElementById("email");
let btn = document.getElementById("btn");
let error = document.getElementById("error");
let msg=document.getElementById("msg");
let email_validation = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
name.addEventListener("blur", function () {
    if (name.value.trim() === "") {
        error.innerHTML = "Name is required!";
        error.style.color = "red";
        name.classList.add("red");
        name.classList.remove("green");
    }
    else if (name.value.trim().length < 3) {
        error.innerHTML = "Name should be at least 3 characters!";
        error.style.color = "red";
        name.classList.add("red");
        name.classList.remove("green");
    }

    else {
        name.classList.remove("red");
        name.classList.add("green");
        error.innerHTML = "";
    }
});


email.addEventListener("blur", function () {
    if (email.value.trim() === "") {
        error.innerHTML = "Email is required!";
        error.style.color = "red";

        email.classList.add("red");
        email.classList.remove("green");
    }

    else if (!email_validation.test(email.value.trim())) {
        error.innerHTML = "Invalid email!";
        error.style.color = "red";

        email.classList.add("red");
        email.classList.remove("green");
    }

    else {
        email.classList.remove("red");
        email.classList.add("green");

        error.innerHTML = "";
    }
});


btn.addEventListener("click", function () {

    // Name validation
    if (name.value.trim() === "") {
        error.innerHTML = "Name is required!";
        error.style.color = "red";

        name.classList.add("red");
        name.classList.remove("green");

        return;
    }

    else if (name.value.trim().length < 3) {
        error.innerHTML = "Name should be at least 3 characters!";
        error.style.color = "red";

        name.classList.add("red");
        name.classList.remove("green");

        return;
    }

    // Email validation
    if (email.value.trim() === "") {
        error.innerHTML = "Email is required!";
        error.style.color = "red";

        email.classList.add("red");
        email.classList.remove("green");

        return;
    }

    else if (!email_validation.test(email.value.trim())) {
        error.innerHTML = "Invalid email!";
        error.style.color = "red";

        email.classList.add("red");
        email.classList.remove("green");

        return;
    }

    // Everything is correct
    name.classList.remove("red");
    email.classList.remove("red");
    name.value="";
    email.value="";
    msg.value="";
    name.classList.add("green");
    email.classList.add("green");

    error.innerHTML = "";
});