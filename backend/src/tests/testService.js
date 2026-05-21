import connectDatabase from "./database/connection.js";
import UrlService from "./services/urlService.js";

const runTest = async () => {
  await connectDatabase();

  const urlService = new UrlService();

  const result =
    await urlService.createShortUrl(
      "https://google.com"
    );

  console.log(result);

  process.exit(0);
};

runTest();