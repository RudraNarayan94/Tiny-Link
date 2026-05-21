import crypto from "crypto";

const BASE62_CHARS =
  "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

class HashStrategy {
  constructor(length = 7) {
    this.length = length;
  }

  generate(input) {
    const hash = crypto
      .createHash("md5")
      .update(input)
      .digest("hex");

    let number = BigInt(`0x${hash}`);

    let shortCode = "";
    while (
      number > 0n &&
      shortCode.length < this.length
    ) {
      const remainder = number % 62n;
      shortCode = BASE62_CHARS[Number(remainder)] + shortCode;
      number = number / 62n;
    }
    return shortCode;
  }
}

export default HashStrategy;