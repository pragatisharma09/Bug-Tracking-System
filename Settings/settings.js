// ================== ELEMENTS ==================
const saveBtn = document.getElementById("saveBtn");
const fullname = document.getElementById("fullname");
const email = document.getElementById("email");

const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");

const newPassword = document.getElementById("new-password");
const confirmPassword = document.getElementById("confirm-password");

const editBtn = document.getElementById("editProfile");
const search = document.getElementById("searchInput");
const toggles = document.querySelectorAll(".notification-toggle");


// ================== LOAD DATA ==================
window.addEventListener("load", function(){

    fullname.value = localStorage.getItem("name") || "";
    email.value = localStorage.getItem("email") || "";

    profileName.innerText = fullname.value;
    profileEmail.innerText = email.value;

    // Load toggle states
    toggles.forEach((toggle, index) => {
        toggle.checked = localStorage.getItem("toggle" + index) === "true";
    });

});


// ================== SAVE BUTTON ==================
saveBtn.addEventListener("click", function(){

    // Password check
   if(newPassword.value !== confirmPassword.value){

    alert("Password does not match");
    return;

}
else{

    alert("Password updated successfully");

}

    // Save data
    localStorage.setItem("name", fullname.value);
    localStorage.setItem("email", email.value);

    profileName.innerText = fullname.value;
    profileEmail.innerText = email.value;

    // Update all profile names
document.getElementById("sideName").innerText = fullname.value;
document.getElementById("headerName").innerText = fullname.value;


// Update avatar initials
let initials = fullname.value
.split(" ")
.map(word => word[0])
.join("")
.toUpperCase();


document.getElementById("sideAvatar").innerText = initials;
document.getElementById("headerAvatar").innerText = initials;
document.getElementById("profileAvatar").innerText = initials;

    // Button animation
    saveBtn.innerHTML = "Saved ✓";
    saveBtn.classList.add("saved");

    setTimeout(function(){
        saveBtn.innerHTML = "Save All Changes";
        saveBtn.classList.remove("saved");
    }, 2000);

});


// ================== EDIT PROFILE ==================
editBtn.addEventListener("click", () => {

    if(fullname.hasAttribute("readonly")){
        fullname.removeAttribute("readonly");
        email.removeAttribute("readonly");
        editBtn.innerText = "Lock 🔒";
    } 
    else {
        fullname.setAttribute("readonly", true);
        email.setAttribute("readonly", true);
        editBtn.innerText = "Edit ✏️";
    }

});


// ================== TOGGLES ==================

toggles.forEach((toggle, index) => {

    toggle.addEventListener("change", function(){

        localStorage.setItem("toggle" + index, this.checked);

        if(this.checked){
            console.log("Notification Enabled");
        }
        else{
            console.log("Notification Disabled");
        }

    });

});


// ================== SEARCH ==================
search.addEventListener("keyup", () => {

    const value = search.value.toLowerCase();

    if(value.includes("password")){
        console.log("Go to password section");
    }

});
