export type User = {
	id: string;
	email: string;
	firstname: string;
	lastname: string;
};

export type Hotel = {
	id: string;
	name: string;
	location: string;
	image_url: string;
	price_per_night: number;
};

export type Booking = {
	id: number;
	hotel_id: number;
	customer_id: number;
	customer_name: string;
	check_in_date: string;
	check_out_date: string;
	guests: number;
	price_total: number;
};

export type BookingWithHotel = Booking & {
	hotel: Hotel | null;
};
