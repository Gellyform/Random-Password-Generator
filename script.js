const passwordgenerated = document.getElementById("result");
const lowercasebox = document.getElementById("lowercase");
const uppercasebox = document.getElementById("uppercase");
const numberbox = document.getElementById("numbers");
const symbolbox = document.getElementById("symbols");

function generate(){
  const passwordLength = 12;
  const lowerCaseChar = "abcdefghijklmnopqrstuvwxyz";
  const upperCaseChar = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const symbols = "!@#$%^&*=+/";
  const numbers = "1234567890";
  let password = "";
  let preferred = "";

  preferred += lowercasebox.checked ? lowerCaseChar : "";
  preferred += uppercasebox.checked ? upperCaseChar : "";
  preferred += numberbox.checked ? numbers : "";
  preferred += symbolbox.checked ? symbols : "";

  if(!lowercasebox.checked && !uppercasebox.checked && !numberbox.checked && !symbolbox.checked){
    passwordgenerated.textContent = "Please select atleast one variable!";
    return
  }

  for(let i = 0; i < passwordLength; i++){
    const randompass = Math.floor(Math.random()*preferred.length);
    password += preferred[randompass];
  }
  passwordgenerated.textContent = `Password Generated: ${password}`;
  return;
}
