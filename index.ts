import app from "./src/server";
import { connectDB } from "./src/config/database";

await connectDB();

app.listen(3000, () => console.log("Server running on port 3000"));
