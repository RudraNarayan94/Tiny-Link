const logger = {
  info: (message) => {
    console.log(`[INFO] ${message}`);
  },

  error: (message) => {
    if (message instanceof Error) {
      console.error(`[ERROR] ${message.message}\nStack: ${message.stack}`);
    } else {
      console.error(`[ERROR] ${message}`);
    }
  },

  warn: (message) => {
    console.warn(`[WARN] ${message}`);
  },
};

export default logger;