import { Router } from "express";
import {
	deleteBooking,
	getBookingByHotelId,
	getBookingByUserId,
	getBookings,
	postBooking,
} from "../controllers/bookingControllers.js";

const router = Router();

router.get("/", getBookings);

router.get("/hotel/:id", getBookingByHotelId);

router.get("/user/:id", getBookingByUserId);

router.post("/", postBooking);

router.delete("/:id", deleteBooking);

export default router;
