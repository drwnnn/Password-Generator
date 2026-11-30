function generatePassword(options) {
  const activePools = getActivePools(options);
  if (activePools.length === 0) return "";

  const combinedPool = activePools.join("");
  let password = "";

  for (let i = 0; i < options.length; i++) {
    const randomIndex = Math.floor(Math.random() * combinedPool.length);
    password += combinedPool[randomIndex];
  }

  return password;
}