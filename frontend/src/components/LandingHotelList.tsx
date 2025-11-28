import { useEffect, useState } from "react";
import { apiClient } from "../api/apiClient";
import type { Hotel } from "../types/types";

const LandingHotelList = () => {
	const [hotels, setHotels] = useState<Hotel[]>([]);

	useEffect(() => {
		const fetchHotels = async () => {
			apiClient.get("/hotels/random").then((response) => {
				console.log(response);
				setHotels(response.data);
			});
		};

		fetchHotels();
	}, []);

	return (
		<div className="py-12">
			<h2 className="text-3xl font-semibold mb-10">
				Some hotels our users love
			</h2>
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
				{hotels &&
					hotels.map((hotel) => (
						<div
							key={hotel.id}
							className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col"
						>
							<div className="relative h-48">
								<img
									src={hotel.image_url}
									alt={hotel.name}
									className="w-full h-full object-cover"
								/>
								<div className="absolute top-0 right-0 bg-blue-600 text-white px-3 py-1 rounded-bl-lg font-semibold text-sm">
									Recommended
								</div>
							</div>
							<div className="p-5 flex flex-col grow">
								<h2
									className="text-xl font-bold text-gray-900 mb-2"
									title={hotel.name}
								>
									{hotel.name} ID: {hotel.id}
								</h2>
								<div className="flex items-center text-gray-600 mb-4 text-sm">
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
									{hotel.location}
								</div>
								<div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center">
									<span className="text-sm text-gray-500">Per night</span>
									<a
										href={`/hotels/${hotel.id}`}
										className="bg-blue-600 hover:bg-blue-700 cursor-pointer text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
									>
										View Details
									</a>
								</div>
							</div>
						</div>
					))}
			</div>
		</div>
	);
};

export default LandingHotelList;
