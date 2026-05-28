
const password = document.querySelector("#password");
const placeholder = document.querySelector("input[placeholder='Enter your password']");
const ruleLength = document.querySelector("#rule-length");
const ruleNumber = document.querySelector("#rule-number");
console.log(password, ruleLength, ruleNumber);
password.addEventListener("input", (e) => {
    if (password.value.length >= 8) {ruleLength.textContent = "✅"}   else {ruleLength.textContent = "At least 8 character"};
    if(/\d/.test(password.value)) {ruleNumber.textContent = "✅"} else {ruleNumber.textContent = "Contains a number"};
});
