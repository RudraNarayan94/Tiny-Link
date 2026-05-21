import Base62Strategy from "./strategies/base62Strategy.js";
class ShortCodeGenerator {
  constructor(strategy = new Base62Strategy()) {
    this.strategy = strategy;
  }

  generate(input) {
    return this.strategy.generate(input);
  }

  setStrategy(strategy) {
    this.strategy = strategy;
  }
}

export default ShortCodeGenerator;