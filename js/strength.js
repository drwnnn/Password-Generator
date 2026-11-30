function calculateStrength(password, options) {
  if (!password) {
    return { label: "None", level: "none", percent: 0, entropy: 0 };
  }

  const activePools = getActivePools(options);
  const poolSize = activePools.join("").length;

  if (poolSize === 0) {
    return { label: "None", level: "none", percent: 0, entropy: 0 };
  }

  const entropy = Math.round(password.length * Math.log2(poolSize));

  if (entropy < 45) {
    return { label: `Weak (${entropy} bits)`, level: "weak", percent: 33, entropy };
  }

  if (entropy < 75) {
    return { label: `Fair (${entropy} bits)`, level: "fair", percent: 66, entropy };
  }

  return { label: `Strong (${entropy} bits)`, level: "strong", percent: 100, entropy };
}