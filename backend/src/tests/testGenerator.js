import mongoose from "mongoose";

import ShortCodeGenerator from "../generators/shortCodeGenerator.js";

const objectId = new mongoose.Types.ObjectId().toString();
const generator = new ShortCodeGenerator();
const shortCode = generator.generate(objectId);

console.log("ObjectId:", objectId);

console.log("Short Code:", shortCode);