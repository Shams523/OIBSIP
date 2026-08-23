let degree = document.getElementById("degree");
let message_div = document.getElementById("message-div");
let message = document.getElementById("message");
let btn_temprature = document.getElementById("temperature");
let div_result = document.getElementById("result");
let select = document.getElementById("types");

let p_cel = document.getElementById("p-cel");
let s_cel = document.getElementById("s-cel");

let p_fah = document.getElementById("p-fah");
let s_fah = document.getElementById("s-fah");

let p_k = document.getElementById("p-k");
let s_k = document.getElementById("s-k");

let text1 = document.getElementById("text1");
let text2 = document.getElementById("text2");
let text3 = document.getElementById("text3");

let clear = document.getElementById("clear");

let value =select.value;

let cel=document.getElementById("cel");
let fah=document.getElementById("fah");
let k=document.getElementById("k");


// Get selected temperature type
select.addEventListener("change", function () {
    value = select.value;
});


// Validation
degree.addEventListener("blur", function () {

    if (degree.value.trim() === "") {

        console.log("error");

        degree.classList.add("red");

        message_div.classList.add("red");
        message_div.style.padding = "5px";
        message_div.style.margin = "10px";
        message_div.style.background = "#80808028";

        message.innerHTML = "Please! Enter a Value";
        message.style.color = "red";

    } else {

        degree.classList.remove("red");
        message_div.classList.remove("red");

        message_div.style.padding = "0";
        message_div.style.margin = "0";
        message_div.style.background = "none";

        message.innerHTML = "";
    }
});


// Temperature conversion
btn_temprature.addEventListener("click", function () {

    // Check if input is empty
    if (degree.value.trim() === "") {
        return;
    }
    div_result.classList.remove("hidden");

    div_result.classList.add("show_result");

    text1.classList.remove("hidden");

    text2.classList.remove("hidden");

    text3.classList.remove("hidden");

    let degreeValue = Number(degree.value);


    // Celsius
    if (value === "Celsius") {

        p_cel.innerHTML = "Your input";
        s_cel.innerHTML = degreeValue;
        cel.style.color="white";

        text1.style.background = "darkblue";
        text1.style.color = "white";
        if(text2.style.background=="darkblue" || text2.style.color=="white" || fah.style.color=="white"){
            text2.style.background="#80808028";
            text2.style.color="black";
            fah.style.color="darkblue";
        }
         if(text3.style.background=="darkblue" || text3.style.color=="white" ||k.style.color=="white"){
            text3.style.background="#80808028";
            text3.style.color="black";
            k.style.color="darkblue";
        }
        // Celsius → Fahrenheit
        p_fah.innerHTML = "From Celsius";
        s_fah.innerHTML = (degreeValue * 9 / 5) + 32;

        // Celsius → Kelvin
        p_k.innerHTML = "From Celsius";
        s_k.innerHTML = degreeValue + 273.15;
    }
    // Fahrenheit
    else if (value === "Fahrenheit") {

        p_fah.innerHTML = "Your input";
        s_fah.innerHTML = degreeValue;
         fah.style.color="white";
        text2.style.background = "darkblue";
        text2.style.color = "white";

         if(text1.style.background=="darkblue" || text1.style.color=="white" ||cel.style.color=="white"){
            text1.style.background="#80808028";
            text1.style.color="black";
            cel.style.color="darkblue"
        }
         if(text3.style.background=="darkblue" || text3.style.color=="white" || k.style.color=="white"){
            text3.style.background="gray";
            text3.style.color="black";
            k.style.color="darkblue";
        }
        // Fahrenheit → Celsius
        p_cel.innerHTML = "From Fahrenheit";
        s_cel.innerHTML = (degreeValue - 32) * 5 / 9;

        // Fahrenheit → Kelvin
        p_k.innerHTML = "From Fahrenheit";
        s_k.innerHTML = (degreeValue - 32) * 5 / 9 + 273.15;
    }

    else if (value === "kelvin") {

      
        p_k.innerHTML = "Your input";
        s_k.innerHTML = degreeValue;
         k.style.color="white";

        text3.style.background = "darkblue";
        text3.style.color = "white";

         if(text2.style.background=="darkblue" || text2.style.color=="white" ||fah.style.color=="white"){
            text2.style.background="#80808028";
            text2.style.color="black";
            fah.style.color="darkblue";
        }
         if(text1.style.background=="darkblue" || text1.style.color=="white" ||cel.style.color=="white"){
            text1.style.background="#80808028";
            text1.style.color="black";
            cel.style.color="darkblue";
        }

        // Kelvin → Celsius
        p_cel.innerHTML = "From Kelvin";
        s_cel.innerHTML = degreeValue - 273.15;

        // Kelvin → Fahrenheit
        p_fah.innerHTML = "From Kelvin";
        s_fah.innerHTML = (degreeValue - 273.15) * 9 / 5 + 32;
    }
});


clear.addEventListener("click", function () {

    // Hide result
    div_result.classList.add("hidden");
    div_result.classList.remove("show_result");

    // Clear input
    degree.value = "";

    // Clear message
    message.innerHTML = "";

    // Reset validation
    degree.classList.remove("red");
    message_div.classList.remove("red");

    message_div.style.padding = "0";
    message_div.style.margin = "0";
    message_div.style.background = "none";

    // Hide result cards
    text1.classList.add("hidden");
    text2.classList.add("hidden");
    text3.classList.add("hidden");

    // Reset cards style
    text1.style.background = "";
    text2.style.background = "";
    text3.style.background = "";

    text1.style.color = "";
    text2.style.color = "";
    text3.style.color = "";

    // Reset temperature icons/text colors
    cel.style.color = "";
    fah.style.color = "";
    k.style.color = "";

    // Clear Celsius
    p_cel.innerHTML = "";
    s_cel.innerHTML = "";

    // Clear Fahrenheit
    p_fah.innerHTML = "";
    s_fah.innerHTML = "";

    // Clear Kelvin
    p_k.innerHTML = "";
    s_k.innerHTML = "";

});