const nameInput = document.getElementById("nameInput");
const jobSelect = document.getElementById("jobSelect");
const showBtn = document.getElementById("showBtn");
const box = document.getElementById("box");

// onfocus event → change input border
nameInput.onfocus = function () {
  nameInput.style.border = "2px solid blue"; // event: onfocus
};

// onchange event → show selected job in console
jobSelect.onchange = function () {
  console.log("Job selected:", jobSelect.value); // event: onchange
};

// onclick event → display message inside the box
showBtn.onclick = function () {
  if (nameInput.value === "" || jobSelect.value === "") {
    alert("Please fill all fields");
    return;
  }

  // Show message inside the box (like the doctor did)
  box.textContent = "Hello " + nameInput.value + " - " + jobSelect.value;
};

// addEventListener → mouseenter effect
box.addEventListener("mouseenter", function () {
  box.style.background = "orange"; // event: mouseenter
});

// addEventListener → mouseleave effect
box.addEventListener("mouseleave", function () {
  box.style.background = "blue"; // event: mouseleave
});
