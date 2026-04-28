
// ✅ INIT EMAILJS
emailjs.init("gKNs9vPM-qoaTgbHD");

let selectedProduct = "";

// NAVIGATION
function showSection(id){
    document.querySelectorAll("section").forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
    document.getElementById("navLinks").classList.remove("show");
}

function toggleMenu(){
    document.getElementById("navLinks").classList.toggle("show");
}

// FORM CONTROL
function openForm(product){
    selectedProduct = product;
    document.getElementById("formPage").style.display = "block";
    document.getElementById("orderProduct").innerText = "Product: " + product;
}

function closeForm(){
    document.getElementById("formPage").style.display = "none";
}

function showSuccessDialog(){
    document.getElementById("successDialog").style.display = "block";
}

function closeSuccessDialog(){
    document.getElementById("successDialog").style.display = "none";
    closeForm();
    showSection('home');

    document.querySelectorAll("input").forEach(i => i.value = "");
}

// ✅ SUBMIT FORM (FIXED)
function submitForm(){

    const data = {
        fullName: document.getElementById("fullName").value.trim(),
        email: document.getElementById("email").value.trim(),
        country: document.getElementById("country").value.trim(),
        address: document.getElementById("address").value.trim(),
        grams: document.getElementById("grams").value.trim(),
        mobile: document.getElementById("mobile").value.trim(),
        product: selectedProduct
    };

    if(Object.values(data).some(v => !v)){
        alert("Please fill all fields");
        return;
    }

    emailjs.send("service_e74whwl", "template_t3jr1vm", data)
    .then(function(response) {
        console.log("SUCCESS!", response);
        showSuccessDialog();
    })
    .catch(function(error) {
        console.error("FAILED...", error);
        alert("Error: " + JSON.stringify(error));
    });
}