// import express from "express";
// import dotenv from "dotenv";

// import cookieParser from "cookie-parser";
// import cors from "cors";
// import path from "path";
// import { fileURLToPath } from "url";

// import userRoutes from "./routes/users.js";

// import brandRoutes from "./routes/brand.js";
// import bannerRoutes from "./routes/banner.js";

// import { connectDatabase } from "./config/dbConnect.js";
// import errorMiddleware from "./middlewares/errors.js";
// import productRoutes from "./routes/products.js";
// import homeRoutes from "./routes/home.js";
// import categoryRoutes from "./routes/categories.js";
// import authRoutes from "./routes/auth.js";
// import orderRoutes from "./routes/order.js";
// import paymentRoutes from "./routes/payment.js";

// import { stripeWebhook } from "./controllers/paymentControllers.js";

// import bodyParser from "body-parser";

// import passport from "./config/passport.js";
// // import "./config/passport.js";

// // --------------------
// // Load Environment Variables (ALWAYS LOAD)
// // --------------------

// // dotenv.config({
// //   path: "./config/config.env",
// // });
// // dotenv.config();

// // --------------------
// // Handle Uncaught Exceptions
// // --------------------
// process.on("uncaughtException", (err) => {
//   console.error(`UNCAUGHT EXCEPTION: ${err.message}`);
//   process.exit(1);
// });

// // --------------------
// // Initialize App
// // --------------------
// const app = express();

// app.set("trust proxy", 1);
// app.set("query parser", "extended");

// // --------------------
// // Connect Database
// // --------------------
// console.log("DB_URI:", process.env.DB_URI);
// connectDatabase();

// // --------------------
// // CORS Configuration
// // --------------------
// const allowedOrigins = ["http://localhost:3000", process.env.FRONTEND_URL];

// app.use(
//   cors({
//     origin: function (origin, callback) {
//       if (!origin || allowedOrigins.includes(origin)) {
//         callback(null, true);
//       } else {
//         callback(new Error("CORS not allowed"));
//       }
//     },
//     credentials: true,
//     methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//     allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
//   }),
// );

// app.options("*", cors());

// // --------------------
// // Stripe Webhook (RAW body required BEFORE express.json())
// // --------------------
// // app.use(
// //   "/api/v1/payment/webhook",
// //   express.raw({ type: "application/json" }),
// //   paymentRoutes, // <-- make sure paymentRoutes has .post("/payment/webhook", ...)
// // );

// // app.post(
// //   "/api/v1/payment/webhook",
// //   express.raw({ type: "application/json" }),
// //   stripeWebhook,
// // );

// // Stripe requires raw body for webhook
// app.post(
//   "/api/v1/payment/webhook",
//   bodyParser.raw({ type: "application/json" }),
//   stripeWebhook,
// );

// // --------------------
// // Body Parsers
// // --------------------
// app.use(express.json({ limit: "10mb" }));
// app.use(express.urlencoded({ extended: true }));
// app.use(cookieParser());

// app.use(passport.initialize());

// // --------------------
// // Routes
// // --------------------

// app.use("/api/v1", productRoutes);
// app.use("/api/v1", authRoutes);
// app.use("/api/v1", orderRoutes);

// app.use("/api/v1", paymentRoutes);

// app.use("/api/v1", userRoutes);

// //-----------------------------------
// app.use("/api/v1/products", productRoutes);
// app.use("/api/v1/categories", categoryRoutes);

// app.use("/api/v1/orders", orderRoutes);
// app.use("/api/v1/payment", paymentRoutes);

// app.use("/api/v1/home", homeRoutes);

// app.use("/api/v1/brands", brandRoutes);
// app.use("/api/v1/banners", bannerRoutes);

// // --------------------
// // Serve Frontend (Optional - if hosting backend + frontend together)
// // --------------------
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// if (process.env.NODE_ENV === "production") {
//   app.use(express.static(path.join(__dirname, "../frontend/build")));

//   app.get("*", (req, res) => {
//     res.sendFile(path.resolve(__dirname, "../frontend/build/index.html"));
//   });
// }

// // --------------------
// // Error Middleware (MUST BE LAST)
// // --------------------
// app.use(errorMiddleware);

// // --------------------
// // Start Server
// // --------------------
// const PORT = process.env.PORT || 4000;

// const server = app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT} in ${process.env.NODE_ENV} mode`);
// });

// // --------------------
// // Handle Unhandled Promise Rejections
// // --------------------
// process.on("unhandledRejection", (err) => {
//   console.error(`UNHANDLED REJECTION: ${err.message}`);
//   server.close(() => {
//     process.exit(1);
//   });
// });

//---------------------------------------------------------------
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import bodyParser from "body-parser";
import passport from "./config/passport.js";

// Routes
import productRoutes from "./routes/products.js";
import authRoutes from "./routes/auth.js";
import orderRoutes from "./routes/order.js";
import paymentRoutes from "./routes/payment.js";

// Database
import { connectDatabase } from "./config/dbConnect.js";

// Middleware
import errorMiddleware from "./middlewares/errors.js";

// Controllers
import { stripeWebhook } from "./controllers/paymentControllers.js";

// ============================================================
// LOAD ENVIRONMENT VARIABLES
// ============================================================

dotenv.config({
  path: "./config/config.env",
});

// ============================================================
// HANDLE UNCAUGHT EXCEPTIONS
// ============================================================

process.on("uncaughtException", (err) => {
  console.error(`UNCAUGHT EXCEPTION: ${err.message}`);
  process.exit(1);
});

// ============================================================
// INITIALIZE APP
// ============================================================

const app = express();

app.set("trust proxy", 1);
app.set("query parser", "extended");

// ============================================================
// CONNECT DATABASE
// ============================================================

console.log("DB_URI:", process.env.DB_URI);

connectDatabase();

// ============================================================
// CORS CONFIGURATION
// ============================================================

const allowedOrigins = [
  "http://localhost:3000",
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests such as Postman/server-side requests
      if (!origin) {
        return callback(null, true);
      }

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      console.error("CORS blocked origin:", origin);

      return callback(new Error("CORS not allowed"));
    },

    credentials: true,

    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],

    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  }),
);

// Handle OPTIONS requests
app.options("*", cors());

// ============================================================
// STRIPE WEBHOOK
// IMPORTANT: RAW BODY MUST COME BEFORE express.json()
// ============================================================

app.post(
  "/api/v1/payment/webhook",
  bodyParser.raw({
    type: "application/json",
  }),
  stripeWebhook,
);

// ============================================================
// BODY PARSERS
// ============================================================

app.use(
  express.json({
    limit: "10mb",
  }),
);

app.use(
  express.urlencoded({
    extended: true,
  }),
);

app.use(cookieParser());

// ============================================================
// PASSPORT
// ============================================================

app.use(passport.initialize());

// ============================================================
// API ROUTES
// ============================================================

// ------------------------------------------------------------
// Authentication
// ------------------------------------------------------------

app.use("/api/v1", authRoutes);

// ------------------------------------------------------------
// Users
// ------------------------------------------------------------

// app.use("/api/v1", userRoutes);

// ------------------------------------------------------------
// Products
// ------------------------------------------------------------

// Your productRoutes should contain routes such as:
// GET    /products
// GET    /products/:id
// POST   /products
// DELETE /products/:id

app.use("/api/v1", productRoutes);

// ------------------------------------------------------------
// Categories
// ------------------------------------------------------------

// Frontend:
// GET /api/v1/categories

// ------------------------------------------------------------
// Brands
// ------------------------------------------------------------

// Frontend:
// GET /api/v1/brands

// ------------------------------------------------------------
// Banners
// ------------------------------------------------------------

// Frontend:
// GET /api/v1/banners
// GET /api/v1/banners?type=hero
// GET /api/v1/banners?type=side

// ------------------------------------------------------------
// Home
// ------------------------------------------------------------

// ------------------------------------------------------------
// Orders
// ------------------------------------------------------------

// Frontend:
// /api/v1/orders

app.use("/api/v1/orders", orderRoutes);

// ------------------------------------------------------------
// Payments
// ------------------------------------------------------------

// Frontend:
// /api/v1/payment/...

app.use("/api/v1/payment", paymentRoutes);

// ============================================================
// HEALTH CHECK
// ============================================================

app.get("/api/v1/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is running successfully",
  });
});

// ============================================================
// SERVE FRONTEND IN PRODUCTION
// ============================================================

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

if (process.env.NODE_ENV === "production") {
  const frontendPath = path.join(__dirname, "../frontend/build");

  app.use(express.static(frontendPath));

  app.get("*", (req, res) => {
    res.sendFile(path.resolve(frontendPath, "index.html"));
  });
}

// ============================================================
// ERROR MIDDLEWARE
// MUST BE LAST
// ============================================================

app.use(errorMiddleware);

// ============================================================
// START SERVER
// ============================================================

const PORT = process.env.PORT || 4000;

const server = app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT} in ${
      process.env.NODE_ENV || "DEVELOPMENT"
    } mode`,
  );
});

// ============================================================
// HANDLE UNHANDLED PROMISE REJECTIONS
// ============================================================

process.on("unhandledRejection", (err) => {
  console.error(`UNHANDLED REJECTION: ${err.message}`);

  server.close(() => {
    process.exit(1);
  });
});
