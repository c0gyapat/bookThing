import { useEffect } from "react";
import toast from "react-hot-toast";
import useGetUser from "../hooks/useGetUser";

const Navbar = () => {
	const user = useGetUser();

	useEffect(() => {
		console.log("Current user:", user);
	}, [user]);

	return (
		<nav className="w-full bg-white border-b border-gray-200">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex justify-between items-center h-16">
					<a
						href="/"
						className="text-2xl font-bold text-gray-900 transition-colors cursor-pointer"
					>
						Hotel<span className="text-blue-600">Thing</span>
					</a>

					<div className="hidden md:flex items-center space-x-8">
						<a
							href="/"
							className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
						>
							Home
						</a>
						<a
							href="/hotels"
							className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
						>
							Hotels
						</a>
					</div>

					<div className="flex items-center space-x-3">
						{!user ? (
							<>
								<a
									href="/login"
									className="text-gray-700 hover:text-blue-600 px-4 py-2 font-medium cursor-pointer transition-colors"
								>
									Login
								</a>
								<a
									href="/register"
									className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 font-medium cursor-pointer transition-colors"
								>
									Sign Up
								</a>
							</>
						) : (
							<>
								<div className="flex items-center space-x-3 px-3 py-1">
									<div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center">
										<span className="text-white font-semibold text-sm">
											{user.firstname[0].toUpperCase()}
											{user.lastname[0].toUpperCase()}
										</span>
									</div>
									<div className="hidden lg:block">
										<p className="text-sm font-medium text-gray-900">
											{user.firstname} {user.lastname}
										</p>
									</div>
								</div>
								<a
									href="/bookings"
									className="text-gray-700 hover:text-blue-600 px-4 py-2 font-medium cursor-pointer transition-colors"
								>
									My Bookings
								</a>
								<button
									onClick={() => {
										localStorage.removeItem("authToken");
										window.location.href = "/";
										toast.success("Logged out successfully");
									}}
									className="text-gray-700 hover:text-blue-600 px-4 py-2 font-medium cursor-pointer transition-colors"
								>
									Logout
								</button>
							</>
						)}
					</div>
				</div>
			</div>
		</nav>
	);
};

export default Navbar;
