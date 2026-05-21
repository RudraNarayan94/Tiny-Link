const BASE62_CHARS =
  "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

class Base62Strategy {
  generate(input) {
    // convert hex string into large integer
    let number = BigInt(`0x${input}`);

    if (number === 0n) {
      return BASE62_CHARS[0];
    }

    let shortCode = "";
    while (number > 0n) {
      const remainder = number % 62n;
      shortCode = BASE62_CHARS[Number(remainder)] + shortCode;
      number = number / 62n;
    }
    return shortCode;
  }
}

export default Base62Strategy;