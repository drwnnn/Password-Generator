function getSecureRandomInt(max) {
  const array = new Uint32Array(1);
  const limit = Math.floor(0xffffffff / max) * max;
  let randomValue;

  do {
    window.crypto.getRandomValues(array);
    randomValue = array[0];
  } while (randomValue >= limit);

  return randomValue % max;
}

function generatePassword(options) {
  const activePools = getActivePools(options);
  if (activePools.length === 0) return "";

  const combinedPool = activePools.join("");
  let password = "";

  for (let i = 0; i < options.length; i++) {
    const randomIndex = getSecureRandomInt(combinedPool.length);
    password += combinedPool[randomIndex];
  }

  return password;
}