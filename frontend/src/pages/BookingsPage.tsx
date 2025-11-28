import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { apiClient } from "../api/apiClient";
import useGetUser from "../hooks/useGetUser";
import type { Booking, BookingWithHotel } from "../types/types";

const BookingsPage = () => {
	const user = useGetUser();
	const [bookings, setBookings] = useState<BookingWithHotel[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		if (user) {
			apiClient
				.get(`/bookings/user/${user.id}`)
				.then(async (response) => {
					console.log("Bookings:", response.data);
					const bookingsData = response.data;
					const bookingsWithHotels = await Promise.all(
						bookingsData.map(async (booking: Booking) => {
							try {
								const hotelResponse = await apiClient.get(
									`/hotels/${booking.hotel_id}`
								);
								return {
									...booking,
									hotel: hotelResponse.data,
								};
							} catch (error) {
								console.error(
									`Error fetching hotel ${booking.hotel_id}:`,
									error
								);
								return {
									...booking,
									hotel: null,
								};
							}
						})
					);

					setBookings(bookingsWithHotels);
					setLoading(false);
				})
				.catch((error) => {
					console.error("Error fetching bookings:", error);
					setLoading(false);
				});
		}
	}, [user]);

	const calculateNights = (checkIn: string, checkOut: string) => {
		const nights = Math.ceil(
			(new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
				(1000 * 60 * 60 * 24)
		);
		return nights > 0 ? nights : 0;
	};

	const handleCancelBooking = async (bookingId: number) => {
		try {
			await apiClient.delete(`/bookings/${bookingId}`);
			setBookings((prevBookings) =>
				prevBookings.filter((booking) => booking.id !== bookingId)
			);
			toast.success("Booking cancelled successfully");
		} catch (error) {
			console.error("Error cancelling booking:", error);
			toast.error("Failed to cancel booking");
		}
	};

	if (loading) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<div className="text-xl text-gray-600">Loading your bookings...</div>
			</div>
		);
	}

	if (!user) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<div className="text-center">
					<h2 className="text-2xl font-bold text-gray-900 mb-4">
						Please log in to view your bookings
					</h2>
					<a
						href="/auth/login"
						className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-semibold transition-colors"
					>
						Log In
					</a>
				</div>
			</div>
		);
	}

	return (
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
			<div className="mb-8">
				<h1 className="text-4xl font-bold text-gray-900 mb-2">My Bookings</h1>
				<p className="text-gray-600">
					Manage and view all your hotel reservations
				</p>
			</div>

			{bookings.length === 0 ? (
				<div className="bg-white rounded-lg shadow-md p-12 text-center">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						className="h-24 w-24 mx-auto text-gray-300 mb-4"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
						/>
					</svg>
					<h2 className="text-2xl font-bold text-gray-900 mb-2">
						No bookings yet
					</h2>
					<p className="text-gray-600 mb-6">
						Start planning your next trip by browsing our hotels
					</p>
					<a
						href="/hotels"
						className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-semibold transition-colors inline-block"
					>
						Browse Hotels
					</a>
				</div>
			) : (
				<div className="space-y-6">
					{bookings.map((booking) => (
						<div
							key={booking.id}
							className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
						>
							<div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6">
								{/* Hotel Image */}
								<div className="md:col-span-1">
									<div className="relative h-48 md:h-full rounded-lg overflow-hidden">
										{booking.hotel ? (
											<img
												src={booking.hotel.image_url}
												alt={booking.hotel.name}
												className="w-full h-full object-cover"
											/>
										) : (
											<div className="w-full h-full bg-gray-200 flex items-center justify-center">
												<span className="text-gray-400">No image</span>
											</div>
										)}
									</div>
								</div>

								{/* Booking Details */}
								<div className="md:col-span-2 space-y-4">
									<div>
										<h2 className="text-2xl font-bold text-gray-900 mb-1">
											{booking.hotel?.name || "Hotel not found"}
										</h2>
										{booking.hotel && (
											<div className="flex items-center text-gray-600">
												<svg
													xmlns="http://www.w3.org/2000/svg"
													className="h-4 w-4 mr-1"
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
												{booking.hotel.location}
											</div>
										)}
									</div>

									<div className="grid grid-cols-2 gap-4">
										<div>
											<p className="text-sm text-gray-600 mb-1">Check-in</p>
											<p className="font-semibold text-gray-900">
												{new Date(booking.check_in_date).toLocaleDateString(
													undefined,
													{ dateStyle: "medium" }
												)}
											</p>
										</div>
										<div>
											<p className="text-sm text-gray-600 mb-1">Check-out</p>
											<p className="font-semibold text-gray-900">
												{new Date(booking.check_out_date).toLocaleDateString(
													undefined,
													{ dateStyle: "medium" }
												)}
											</p>
										</div>
									</div>

									<div className="flex items-center space-x-4 text-sm">
										<div className="flex items-center text-gray-600">
											<svg
												xmlns="http://www.w3.org/2000/svg"
												className="h-5 w-5 mr-1"
												fill="none"
												viewBox="0 0 24 24"
												stroke="currentColor"
											>
												<path
													strokeLinecap="round"
													strokeLinejoin="round"
													strokeWidth={2}
													d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
												/>
											</svg>
											{calculateNights(
												booking.check_in_date,
												booking.check_out_date
											)}{" "}
											nights
										</div>
										<div className="flex items-center text-gray-600">
											<svg
												xmlns="http://www.w3.org/2000/svg"
												className="h-5 w-5 mr-1"
												fill="none"
												viewBox="0 0 24 24"
												stroke="currentColor"
											>
												<path
													strokeLinecap="round"
													strokeLinejoin="round"
													strokeWidth={2}
													d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
												/>
											</svg>
											{booking.guests}{" "}
											{booking.guests === 1 ? "guest" : "guests"}
										</div>
									</div>
								</div>

								{/* Price & Actions */}
								<div className="md:col-span-1 flex flex-col justify-between items-end">
									<div className="text-right mb-4">
										<p className="text-sm text-gray-600 mb-1">Total Price</p>
										<p className="text-3xl font-bold text-gray-900">
											${booking.price_total}
										</p>
									</div>

									<div className="space-y-2 w-full">
										<a
											href={`/hotels/${booking.hotel_id}`}
											className="block w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium text-center transition-colors cursor-pointer"
										>
											View Hotel
										</a>
										<button
											onClick={() => handleCancelBooking(booking.id)}
											className="w-full bg-white border-2 border-red-300 text-red-600 px-4 py-2 rounded-lg hover:bg-red-50 font-medium transition-colors cursor-pointer"
										>
											Cancel Booking
										</button>
									</div>
								</div>
							</div>

							{/* Booking ID */}
							<div className="bg-gray-50 px-6 py-3 border-t border-gray-200">
								<div className="flex justify-between items-center text-sm text-gray-600">
									<span>Booking ID: #{booking.id}</span>
									<span>Customer: {booking.customer_name}</span>
								</div>
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
};

export default BookingsPage;
