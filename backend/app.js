import cors from "cors";
import express from "express";
import authRoutes from "./routes/authRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import hotelRoutes from "./routes/hotelRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/hotels", hotelRoutes);
app.use("/bookings", bookingRoutes);
app.use("/auth", authRoutes);

app.listen(5500, () => {
	console.log("Server is running on http://localhost:5500");
});
