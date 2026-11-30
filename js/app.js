const passwordOutput = document.getElementById("password-output");
const copyBtn = document.getElementById("copy-btn");
const lengthSlider = document.getElementById("length-slider");
const lengthValue = document.getElementById("length-value");
const uppercaseCheckbox = document.getElementById("include-uppercase");
const lowercaseCheckbox = document.getElementById("include-lowercase");
const numbersCheckbox = document.getElementById("include-numbers");
const symbolsCheckbox = document.getElementById("include-symbols");
const excludeAmbiguousCheckbox = document.getElementById("exclude-ambiguous");
const excludeCharsInput = document.getElementById("exclude-chars");
const strengthLabel = document.getElementById("strength-label");
const strengthBar = document.getElementById("strength-bar");
const warningMsg = document.getElementById("warning-msg");
const generateBtn = document.getElementById("generate-btn");

const ruleCheckboxes = [
  uppercaseCheckbox,
  lowercaseCheckbox,
  numbersCheckbox,
  symbolsCheckbox
];

let copyTimeout;

function getGeneratorOptions() {
  return {
    length: Number(lengthSlider.value),
    uppercase: uppercaseCheckbox.checked,
    lowercase: lowercaseCheckbox.checked,
    numbers: numbersCheckbox.checked,
    symbols: symbolsCheckbox.checked,
    excludeAmbiguous: excludeAmbiguousCheckbox.checked,
    excludedChars: excludeCharsInput.value
  };
}

function updateStrengthUI(password, options) {
  const result = calculateStrength(password, options);
  strengthLabel.textContent = result.label;
  strengthLabel.className = result.level;
  strengthBar.style.width = `${result.percent}%`;
  strengthBar.className = `strength-bar ${result.level}`;
}

function validateRules() {
  const hasActiveRule = ruleCheckboxes.some((checkbox) => checkbox.checked);

  generateBtn.disabled = !hasActiveRule;
  warningMsg.classList.toggle("hidden", hasActiveRule);

  if (!hasActiveRule) {
    passwordOutput.value = "";
    updateStrengthUI("", getGeneratorOptions());
  }

  return hasActiveRule;
}

function handleGenerate() {
  if (!validateRules()) return;

  const options = getGeneratorOptions();
  const password = generatePassword(options);

  if (!password) {
    passwordOutput.value = "";
    warningMsg.textContent = "All characters in selected rules were excluded.";
    warningMsg.classList.remove("hidden");
    updateStrengthUI("", options);
    return;
  }

  warningMsg.textContent = "Select at least one character rule.";
  warningMsg.classList.add("hidden");
  passwordOutput.value = password;
  updateStrengthUI(password, options);
}

async function handleCopy() {
  const password = passwordOutput.value;
  if (!password) return;

  await navigator.clipboard.writeText(password);

  copyBtn.textContent = "Copied!";
  clearTimeout(copyTimeout);
  copyTimeout = setTimeout(() => {
    copyBtn.textContent = "Copy";
  }, 1500);
}

lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value;
});

ruleCheckboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", validateRules);
});

generateBtn.addEventListener("click", handleGenerate);
copyBtn.addEventListener("click", handleCopy);

handleGenerate();