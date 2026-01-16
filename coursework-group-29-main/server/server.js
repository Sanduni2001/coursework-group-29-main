import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/dbConfig.js";
import path from "path";
import { fileURLToPath } from "url";

// --- ROUTE IMPORTS ---
import menuRouter from "./routes/menuItem.routes.js";
import cartRouter from "./routes/cart.routes.js";
import authRouter from "./routes/auth.routes.js";
import reviewRouter from "./routes/review.routes.js"; 
import adminRoute from './routes/adminRoute.js'; // <--- NEW: Added Admin Route

const app = express();
const PORT = process.env.PORT || 4000;

const allowedOrigins = ["http://localhost:5173", "http://localhost:5174"];

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database Connection
connectDB().then(() => {
  console.log("SUCCESS: Database connection established to MongoDB Cloud.");
}).catch((err) => {
  console.log("DATABASE ERROR: Connection failed. Details: ", err);
});

// Static Files (for images)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// --- ROUTES ---
app.use("/api/menu", menuRouter);
app.use("/api/cart", cartRouter);
app.use("/api/auth", authRouter); 
app.use("/api/reviews", reviewRouter);

// <--- NEW: Registered the Admin/User route
app.use("/api/users", adminRoute); 

app.get("/", (req, res) => {
  res.send("Server is up and running!");
});

app.listen(PORT, () => {
  console.log(`Server is accessible on http://localhost:${PORT}`);
});