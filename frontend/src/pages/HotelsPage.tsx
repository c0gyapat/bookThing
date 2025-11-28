import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { apiClient } from "../api/apiClient";
import Hero from "../components/Hero";
import type { Hotel } from "../types/types";

const HotelsPage = () => {
	const searchParams = useSearchParams()[0];
	const [hotels, setHotels] = useState<Hotel[]>([]);
	useEffect(() => {
		if (
			searchParams.get("destination") &&
			searchParams.get("check_in_date") &&
			searchParams.get("check_out_date")
		) {
			apiClient
				.get(
					`/hotels/${searchParams.get("destination")}/${searchParams.get(
						"check_in_date"
					)}/${searchParams.get("check_out_date")}`
				)
				.then((response) => {
					console.log("Hotels:", response.data);
					setHotels(response.data);
				});
		} else {
			apiClient.get("/hotels/random").then((response) => {
				console.log("Hotels:", response.data);
				setHotels(response.data);
			});
		}
	}, [searchParams]);

	return (
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
			<Hero />
			<div className="mt-8 mb-12 text-left">
				<h1 className="text-4xl font-bold text-gray-900 mb-2">
					Hotels{" "}
					{searchParams.get("destination") ? (
						<span>
							in{" "}
							<span className="text-blue-600">
								{searchParams.get("destination")}
							</span>
						</span>
					) : (
						<span className="text-blue-600">all around the world</span>
					)}
				</h1>
				{searchParams.get("check_in_date") &&
				searchParams.get("check_out_date") ? (
					<p className="text-lg text-gray-600">
						{searchParams.get("check_in_date")
							? new Date(searchParams.get("check_in_date")!).toLocaleDateString(
									undefined,
									{ dateStyle: "long" }
							  )
							: "—"}{" "}
						&rarr;{" "}
						{searchParams.get("check_out_date")
							? new Date(
									searchParams.get("check_out_date")!
							  ).toLocaleDateString(undefined, { dateStyle: "long" })
							: "—"}
					</p>
				) : null}
			</div>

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
										href={`/hotels/${hotel.id}?check_in_date=${searchParams.get(
											"check_in_date"
										)}&check_out_date=${searchParams.get("check_out_date")}`}
										className="bg-blue-600 hover:bg-blue-700 cursor-pointer text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
									>
										View Details
									</a>
								</div>
							</div>
						</div>
					))}
			</div>
			{hotels.length === 0 && (
				<div className="text-center py-12 text-gray-500">
					No hotels found for this destination.
				</div>
			)}
		</div>
	);
};

export default HotelsPage;
