import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useParams, useSearchParams } from "react-router-dom";
import { apiClient } from "../api/apiClient";
import useGetUser from "../hooks/useGetUser";
import type { Hotel } from "../types/types";

const HotelPage = () => {
	const { id } = useParams<{ id: string }>();
	const searchParams = useSearchParams()[0];
	const [hotel, setHotel] = useState<Hotel | null>(null);
	const [loading, setLoading] = useState(true);
	const [checkInDate, setCheckInDate] = useState(
		searchParams.get("check_in_date") || ""
	);
	const [checkOutDate, setCheckOutDate] = useState(
		searchParams.get("check_out_date") || ""
	);
	const [guests, setGuests] = useState(1);

	const user = useGetUser();

	useEffect(() => {
		if (id) {
			apiClient
				.get(`/hotels/${id}`)
				.then((response) => {
					console.log("Hotel:", response.data);
					setHotel(response.data);
					setLoading(false);
				})
				.catch((error) => {
					console.error("Error fetching hotel:", error);
					setLoading(false);
				});
		}
	}, [id]);

	const calculateNights = () => {
		if (checkInDate && checkOutDate) {
			const nights = Math.ceil(
				(new Date(checkOutDate).getTime() - new Date(checkInDate).getTime()) /
					(1000 * 60 * 60 * 24)
			);
			return nights > 0 ? nights : 0;
		}
		return 0;
	};

	const getTotalPrice = () => {
		if (hotel && checkInDate && checkOutDate) {
			return calculateNights() * hotel.price_per_night;
		}
		return 0;
	};

	const handleBooking = () => {
		if (hotel && checkInDate && checkOutDate) {
			const bookingData = {
				hotel_id: hotel.id,
				customer_id: user?.id,
				customer_name: user?.firstname + " " + user?.lastname,
				check_in_date: checkInDate,
				check_out_date: checkOutDate,
				guests: guests,
				price_total: getTotalPrice() * guests,
			};

			apiClient
				.post("/bookings", bookingData)
				.then((response) => {
					console.log("Booking successful:", response.data);

					toast.success("Booking successful!");

					setTimeout(() => {
						window.location.href = "/bookings";
					}, 1500);
				})
				.catch((error) => {
					console.error("Error creating booking:", error);
					toast.error("Failed to create booking. Please try again.");
				});
		}
	};

	if (loading) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<div className="text-xl text-gray-600">Loading...</div>
			</div>
		);
	}

	if (!hotel) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<div className="text-xl text-gray-600">Hotel not found</div>
			</div>
		);
	}

	return (
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
			<button
				onClick={() => window.history.back()}
				className="flex items-center text-blue-600 hover:text-blue-700 font-semibold mb-6 transition-colors cursor-pointer"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					className="h-5 w-5 mr-2"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M10 19l-7-7m0 0l7-7m-7 7h18"
					/>
				</svg>
				Back to Hotels
			</button>

			<div className="relative h-96 rounded-xl overflow-hidden mb-8 shadow-lg">
				<img
					src={hotel.image_url}
					alt={hotel.name}
					className="w-full h-full object-cover"
				/>
				<div className="absolute top-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold shadow-md">
					Recommended
				</div>
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
				<div className="lg:col-span-2 space-y-6">
					<div>
						<h1 className="text-4xl font-bold text-gray-900 mb-2">
							{hotel.name}
						</h1>
						<div className="flex items-center text-gray-600 text-lg">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								className="h-5 w-5 mr-2"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
								/>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
								/>
							</svg>
							{hotel.location}
						</div>
					</div>

					<div className="bg-white rounded-lg shadow-md p-6">
						<h2 className="text-2xl font-bold text-gray-900 mb-4">
							About this hotel
						</h2>
						<p className="text-gray-700 leading-relaxed">
							Experience luxury and comfort at {hotel.name}. Located in the
							heart of {hotel.location}, our hotel offers the perfect blend of
							modern amenities and exceptional service. Whether you're traveling
							for business or leisure, we provide everything you need for a
							memorable stay.
						</p>
					</div>

					<div className="bg-white rounded-lg shadow-md p-6">
						<h2 className="text-2xl font-bold text-gray-900 mb-4">Amenities</h2>
						<div className="grid grid-cols-2 gap-4">
							{[
								"Free WiFi",
								"Swimming Pool",
								"Fitness Center",
								"Restaurant",
								"Room Service",
								"Parking",
								"Air Conditioning",
								"Laundry Service",
							].map((amenity) => (
								<div key={amenity} className="flex items-center text-gray-700">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										className="h-5 w-5 mr-2 text-blue-600"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M5 13l4 4L19 7"
										/>
									</svg>
									{amenity}
								</div>
							))}
						</div>
					</div>
				</div>

				<div className="lg:col-span-1">
					<div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
						<div className="mb-6">
							<span className="text-gray-600 text-sm">Price per night</span>
							<div className="text-3xl font-bold text-gray-900">
								${hotel.price_per_night}
							</div>
						</div>

						<div className="mb-3 space-y-3">
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">
									Check-in Date
								</label>
								<input
									type="date"
									value={checkInDate}
									onChange={(e) => setCheckInDate(e.target.value)}
									min={new Date().toISOString().split("T")[0]}
									className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
								/>
							</div>
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">
									Check-out Date
								</label>
								<input
									type="date"
									value={checkOutDate}
									onChange={(e) => setCheckOutDate(e.target.value)}
									min={checkInDate || new Date().toISOString().split("T")[0]}
									className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
								/>
							</div>
						</div>

						<div className="mb-3">
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Guests
							</label>
							<div className="flex items-center justify-between border border-gray-300 rounded-lg px-4 py-3">
								<button
									onClick={() => setGuests(Math.max(1, guests - 1))}
									className="w-8 flex items-center justify-center text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
								>
									<svg
										xmlns="http://www.w3.org/2000/svg"
										className="h-5 w-5"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M20 12H4"
										/>
									</svg>
								</button>
								<span className="text-md font-semibold text-gray-900">
									{guests} {guests === 1 ? "Guest" : "Guests"}
								</span>
								<button
									onClick={() => setGuests(Math.min(10, guests + 1))}
									className="w-8 flex items-center justify-center text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
								>
									<svg
										xmlns="http://www.w3.org/2000/svg"
										className="h-5 w-5"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M12 4v16m8-8H4"
										/>
									</svg>
								</button>
							</div>
						</div>

						{checkInDate && checkOutDate && calculateNights() > 0 && (
							<div className="mb-6 p-4 bg-gray-50 rounded-lg">
								<div className="space-y-2">
									<div className="flex justify-between text-sm text-gray-600">
										<span>
											${hotel.price_per_night} × {calculateNights()} nights
										</span>
										<span>
											${getTotalPrice()} x {guests}
										</span>
									</div>
									<div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-gray-900">
										<span>Total</span>
										<span>${getTotalPrice() * guests}</span>
									</div>
								</div>
							</div>
						)}

						{user ? (
							<div className="space-y-3">
								<button
									disabled={
										!checkInDate || !checkOutDate || calculateNights() <= 0
									}
									onClick={handleBooking}
									className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors cursor-pointer disabled:bg-gray-300 disabled:cursor-not-allowed"
								>
									Book Now
								</button>
								<button className="w-full bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold py-3 rounded-lg transition-colors cursor-pointer">
									Contact Hotel
								</button>
							</div>
						) : null}

						<p className="text-xs text-gray-500 text-center mt-4">
							{user
								? "You won't be charged yet"
								: "Please log in to make a booking"}
							.
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default HotelPage;
