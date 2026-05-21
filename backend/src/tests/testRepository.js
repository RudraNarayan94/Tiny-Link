import mongoose from "mongoose";
import connectDatabase from "../database/connection.js";
import UrlRepository from "../repositories/urlRepository.js";


const runTest = async () => {
  await connectDatabase();

  const repository = new UrlRepository();

  // Create document
  const created =
    await repository.create(
      "https://google.com"
    );

  console.log("Created:", created);

  // Find by long URL
  const existing =
    await repository.findByLongUrl(
      "https://google.com"
    );

  console.log("Found:", existing);

  // Update short code
  const shortCode = "abc123";

  const updated =
    await repository.updateShortCode(
      created._id,
      shortCode
    );

  console.log("Updated:", updated);

  // Find by short code
  const found =
    await repository.findByShortCode(
      shortCode
    );

  console.log("Short Code Lookup:", found);

  process.exit(0);
};

runTest();