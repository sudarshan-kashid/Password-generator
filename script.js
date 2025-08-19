let inputSlider = document.getElementById("inputSlider");
let sliderValue = document.getElementById("sliderValue");
let passbox = document.getElementById("passBox");
let lowerCase = document.getElementById("lowercase");
let upperCase = document.getElementById("uppercase");
let numbers = document.getElementById("numbers");
let symbols = document.getElementById("symbols");
let genBtn = document.getElementById("genBtn");
let copyBtn = document.getElementById("copy");

//showing input slider value
sliderValue.textContent = inputSlider.value;
inputSlider.addEventListener("input", () => {
  sliderValue.textContent = inputSlider.value;
});

genBtn.addEventListener("click", () => {
  passbox.value = generatePassword();
  currentPassword = passbox.value;
});

let lowChars = "abcdefghijklmnopqrstuvwxyz";
let uppChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let num = "0123456789";
let sym = "!@#$&^*~%";

//function to generate password
function generatePassword() {
  let genPassword = "";
  let allChars = "";
  allChars += lowerCase.checked ? lowChars : "";
  allChars += upperCase.checked ? uppChars : "";
  allChars += numbers.checked ? num : "";
  allChars += symbols.checked ? sym : "";

  if (allChars.length == 0 || allChars == "") {
    return genPassword;
  }

  let i = 1;
  while (i <= inputSlider.value) {
    genPassword += allChars.charAt(Math.floor(Math.random() * allChars.length));
    i++;
  }
  return genPassword;
}

//button to copy the password
copyBtn.addEventListener("click", () => {
  if (currentPassword !== "" && currentPassword.length >= 1) {
    navigator.clipboard.writeText(currentPassword);
    copyBtn.innerText = "check";
    copyBtn.title = "Password Copied";
    setTimeout(() => {
      copyBtn.innerHTML = "content_copy";
      copyBtn.title = "";
    }, 3000);
  }
});
