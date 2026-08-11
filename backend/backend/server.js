import dotenv from "dotenv";

dotenv.config({
  path: "./config/config.env",
});

console.log("BACKEND_URL:", process.env.BACKEND_URL);
console.log("GOOGLE_CALLBACK_URL:", process.env.GOOGLE_CALLBACK_URL);
console.log("GOOGLE_CLIENT_ID:", process.env.GOOGLE_CLIENT_ID);

console.log("STRIPE KEY EXISTS:", !!process.env.STRIPE_SECRET_KEY);

await import("./app.js");
