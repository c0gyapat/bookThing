import db from "../db/db.js";

export async function getBookings(req, res) {
	const bookings = db.prepare("SELECT * FROM bookings").all();
	res.send(bookings);
}

export async function getBookingByHotelId(req, res) {
	const { id } = req.params;
	const booking = db
		.prepare("SELECT * FROM bookings WHERE hotel_id = " + id)
		.all();
	res.send(booking);
}

export async function getBookingByUserId(req, res) {
	const { id } = req.params;
	const booking = db
		.prepare("SELECT * FROM bookings WHERE customer_id = " + id)
		.all();
	res.send(booking);
}

export async function postBooking(req, res) {
	const {
		hotel_id,
		customer_id,
		customer_name,
		check_in_date,
		check_out_date,
		guests,
		price_total,
	} = req.body;
	try {
		const stmt = db.prepare(
			"INSERT INTO bookings (hotel_id, customer_id, customer_name, check_in_date, check_out_date, guests, price_total) VALUES (?, ?, ?, ?, ?, ?, ?)"
		);
		stmt.run(
			hotel_id,
			customer_id,
			customer_name,
			check_in_date,
			check_out_date,
			guests,
			price_total
		);
	} catch (error) {
		console.error(error);
		return res.status(500).send({ error: "Failed to add booking" });
	}

	res.status(201).send({ message: "Booking added successfully" });
}

export async function deleteBooking(req, res) {
	const { id } = req.params;
	try {
		const stmt = db.prepare("DELETE FROM bookings WHERE id = ?");
		stmt.run(id);
	} catch (error) {
		console.error(error);
		return res.status(500).send({ error: "Failed to delete booking" });
	}
	res.status(200).send({ message: "Booking deleted successfully" });
}
