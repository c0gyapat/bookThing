import db from "../db/db.js";

export async function getHotels(req, res) {
	const hotels = db.prepare("SELECT * FROM hotels").all();
	res.send(hotels);
}

export async function getHotelById(req, res) {
	const { id } = req.params;
	const hotel = db.prepare("SELECT * FROM hotels WHERE id = ?").get(id);
	res.send(hotel);
}

export async function getHotelByLocationAndAvailability(req, res) {
	const { location, fromDate, toDate } = req.params;
	const hotels = db
		.prepare(
			`SELECT * FROM hotels WHERE location LIKE '%' || ? || '%' AND id NOT IN (
                SELECT hotel_id FROM bookings
                WHERE (check_in_date <= ? AND check_out_date >= ?)
                OR (check_in_date <= ? AND check_out_date >= ?)
                OR (check_in_date >= ? AND check_out_date <= ?)
            )`
		)
		.all(location, fromDate, fromDate, toDate, toDate, fromDate, toDate);
	res.send(hotels);
}

export async function getRandomHotels(req, res) {
	const count = db.prepare("SELECT COUNT(*) as count FROM hotels").get();
	console.log("Total hotels in database:", count);

	const hotels = db
		.prepare("SELECT * FROM hotels ORDER BY RANDOM() LIMIT 12")
		.all();

	console.log("Random hotels returned:", hotels.length);
	res.send(hotels);
}

export async function postHotel(req, res) {
	const { name, location, image_url } = req.body;
	try {
		const stmt = db.prepare(
			"INSERT INTO hotels (name, location, image_url) VALUES (?, ?, ?)"
		);
		stmt.run(name, location, image_url);
	} catch (error) {
		return res.status(500).send({ error: "Failed to add hotel" });
	}

	res.status(201).send({ message: "Hotel added successfully" });
}

export async function putHotel(req, res) {
	const { id } = req.params;
	const { name, location, image_url } = req.body;
	try {
		const stmt = db.prepare(
			"UPDATE hotels SET name = ?, location = ?, image_url = ? WHERE id = ?"
		);
		stmt.run(name, location, image_url, id);
	} catch (error) {
		return res.status(500).send({ error: "Failed to update hotel" });
	}
	res.status(200).send({ message: "Hotel updated successfully" });
}

export async function deleteHotel(req, res) {
	const { id } = req.params;
	try {
		const stmt = db.prepare("DELETE FROM hotels WHERE id = ?");
		stmt.run(id);
	} catch (error) {
		return res.status(500).send({ error: "Failed to delete hotel" });
	}
	res.status(200).send({ message: "Hotel deleted successfully" });
}

export async function bulkPostHotels(req, res) {
	const hotels = req.body;

	if (!Array.isArray(hotels)) {
		return res
			.status(400)
			.send({ error: "Request body must be an array of hotels" });
	}

	try {
		const stmt = db.prepare(
			"INSERT INTO hotels (name, location, image_url) VALUES (?, ?, ?)"
		);

		const insertMany = db.transaction((hotels) => {
			for (const hotel of hotels) {
				stmt.run(hotel.name, hotel.location, hotel.image_url);
			}
		});

		insertMany(hotels);

		res.status(201).send({
			message: "Hotels added successfully",
			count: hotels.length,
		});
	} catch (error) {
		console.error(error);
		return res.status(500).send({ error: "Failed to add hotels" });
	}
}
