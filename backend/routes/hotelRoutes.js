import { Router } from "express";
import {
	bulkPostHotels,
	deleteHotel,
	getHotelById,
	getHotelByLocationAndAvailability,
	getHotels,
	getRandomHotels,
	postHotel,
	putHotel,
} from "../controllers/hotelControllers.js";

const router = Router();

router.get("/", getHotels);

router.get("/random", getRandomHotels);

router.get("/:id", getHotelById);

router.post("/", postHotel);

router.get("/:location/:fromDate/:toDate", getHotelByLocationAndAvailability);

router.put("/:id", putHotel);

router.delete("/:id", deleteHotel);

router.post("/bulk", bulkPostHotels);

export default router;
