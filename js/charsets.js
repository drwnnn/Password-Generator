const CHAR_SETS = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?"
};

function getActivePools(options) {
  const pools = [];

  if (options.uppercase) pools.push(CHAR_SETS.uppercase);
  if (options.lowercase) pools.push(CHAR_SETS.lowercase);
  if (options.numbers) pools.push(CHAR_SETS.numbers);
  if (options.symbols) pools.push(CHAR_SETS.symbols);

  return pools;
}