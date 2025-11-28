import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router";

const Hero = ({ type }: { type?: string }) => {
	const navigate = useNavigate();
	const searchParams = useSearchParams()[0];
	useEffect(() => {
		console.log("Search params:", searchParams.get("destination"));
	}, []);

	async function handleSearch(e: React.FormEvent) {
		e.preventDefault();
		const formData = new FormData(e.target as HTMLFormElement);
		navigate(
			`/hotels?destination=${formData.get(
				"destination"
			)}&check_in_date=${formData.get(
				"check_in_date"
			)}&check_out_date=${formData.get("check_out_date")}`
		);
	}

	if (type == "withText" && searchParams)
		return (
			<section className="bg-white">
				<div className="grid  py-8 mx-auto lg:gap-8 xl:gap-0 lg:py-16 lg:grid-cols-12">
					<form
						onSubmit={handleSearch}
						className="mr-auto place-self-center lg:col-span-7"
					>
						<h1 className="max-w-2xl mb-4 text-4xl font-bold tracking-tight leading-none md:text-5xl xl:text-6xl text-black">
							Book the best hotels ever at Hotel
							<span className="text-blue-600">Thing</span>!
						</h1>
						<p className="max-w-2xl mb-6 font-light text-gray-500 lg:mb-8 md:text-lg lg:text-xl">
							Don't read this. Its just random text to fill up space. Enjoy your
							stay lol
						</p>
						<div className="flex flex-row gap-2 items-center">
							<input
								type="text"
								name="destination"
								className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ring-blue-600 focus:border-0"
								placeholder="Destination"
								required
							/>
							<input
								type="date"
								name="check_in_date"
								className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ring-blue-600 focus:border-0"
								placeholder="Select check-in date"
								required
							/>

							<input
								type="date"
								name="check_out_date"
								className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ring-blue-600 focus:border-0"
								placeholder="Select check-out date"
								required
							/>
							<button
								type="submit"
								className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-3 mr-2 cursor-pointer dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"
							>
								Search
							</button>
						</div>
					</form>
				</div>
			</section>
		);
	return (
		<section className="bg-white">
			<div className="grid  py-8 mx-auto lg:gap-8 xl:gap-0 lg:py-16 lg:grid-cols-12">
				<form
					onSubmit={handleSearch}
					className="mr-auto place-self-center lg:col-span-7"
				>
					<div className="flex flex-row gap-2 items-center">
						<input
							type="text"
							name="destination"
							className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ring-blue-600 focus:border-0"
							placeholder="Destination"
							defaultValue={searchParams.get("destination") || ""}
							required
						/>
						<input
							type="date"
							name="check_in_date"
							className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ring-blue-600 focus:border-0"
							placeholder="Select check-in date"
							defaultValue={searchParams.get("check_in_date") || ""}
							required
						/>

						<input
							type="date"
							name="check_out_date"
							className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ring-blue-600 focus:border-0"
							placeholder="Select check-out date"
							defaultValue={searchParams.get("check_out_date") || ""}
							required
						/>
						<button
							type="submit"
							className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-3 mr-2 cursor-pointer dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"
						>
							Search
						</button>
					</div>
				</form>
			</div>
		</section>
	);
};

export default Hero;
