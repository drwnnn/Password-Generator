const passwordOutput = document.getElementById("password-output");
const lengthSlider = document.getElementById("length-slider");
const lengthValue = document.getElementById("length-value");
const uppercaseCheckbox = document.getElementById("include-uppercase");
const lowercaseCheckbox = document.getElementById("include-lowercase");
const numbersCheckbox = document.getElementById("include-numbers");
const symbolsCheckbox = document.getElementById("include-symbols");
const warningMsg = document.getElementById("warning-msg");
const generateBtn = document.getElementById("generate-btn");

const ruleCheckboxes = [
  uppercaseCheckbox,
  lowercaseCheckbox,
  numbersCheckbox,
  symbolsCheckbox
];

function getGeneratorOptions() {
  return {
    length: Number(lengthSlider.value),
    uppercase: uppercaseCheckbox.checked,
    lowercase: lowercaseCheckbox.checked,
    numbers: numbersCheckbox.checked,
    symbols: symbolsCheckbox.checked
  };
}

function validateRules() {
  const hasActiveRule = ruleCheckboxes.some((checkbox) => checkbox.checked);

  generateBtn.disabled = !hasActiveRule;
  warningMsg.classList.toggle("hidden", hasActiveRule);

  if (!hasActiveRule) {
    passwordOutput.value = "";
  }

  return hasActiveRule;
}

function handleGenerate() {
  if (!validateRules()) return;

  const options = getGeneratorOptions();
  passwordOutput.value = generatePassword(options);
}

lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value;
});

ruleCheckboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", validateRules);
});

generateBtn.addEventListener("click", handleGenerate);

handleGenerate(); 