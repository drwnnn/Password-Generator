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

  const passwordChars = [];

  for (const pool of activePools) {
    if (passwordChars.length < options.length) {
      const randomIndex = getSecureRandomInt(pool.length);
      passwordChars.push(pool[randomIndex]);
    }
  }

  const combinedPool = activePools.join("");
  while (passwordChars.length < options.length) {
    const randomIndex = getSecureRandomInt(combinedPool.length);
    passwordChars.push(combinedPool[randomIndex]);
  }

  return passwordChars.join("");
}