import express, {
  type Express,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import cors from "cors";
import authRoutes from "./routes/AuthRoutes";
import userRoutes from "./routes/UserRoutes";

const app: Express = express();
// CORS
app.use(cors());
// JSON parser
app.use(express.json());

// Routes
app.use("/auth", authRoutes);
app.use("/users", userRoutes);

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  // Mongoose validation
  if (err.name === "ValidationError") {
    return res.status(400).json({ success: false, message: err.message });
  }
  // MongoDB duplicate key
  if (err.code === 11000) {
    return res.status(409).json({ success: false, message: "Duplicate field" });
  }
  // JWT errors
  if (err.name === "JsonWebTokenError") {
    return res.status(401).json({ success: false, message: "Invalid token" });
  }
  // Default
  console.error(err);
  return res
    .status(500)
    .json({ success: false, message: "Internal server error" });
});

export default app;
