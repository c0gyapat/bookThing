import toast from "react-hot-toast";
import { apiClient } from "../../api/apiClient";

const Login = () => {
	type ResponseType = {
		message: string;
		token: string;
	};

	const loginHandler = (e: React.FormEvent) => {
		e.preventDefault();
		const formData = new FormData(e.target as HTMLFormElement);
		const email = formData.get("email");
		const password = formData.get("password");
		apiClient
			.post("/auth/login", { email, password })
			.then((response) => {
				const res: ResponseType = response.data;
				const token = res.token;
				localStorage.setItem("authToken", token);
				window.location.href = "/";
			})
			.catch((error) => {
				console.error("Login failed:", error);
				toast.error(
					"Login failed. Please check your credentials and try again."
				);
			});
	};

	return (
		<div className="min-h-screen flex items-center justify-center p-4">
			<div className="bg-white rounded-lg shadow-md p-8 w-full max-w-md">
				<h1 className="text-3xl font-bold text-gray-800 text-center mb-2">
					Welcome Back
				</h1>
				<p className="text-gray-600 text-center mb-8 text-sm">
					Sign in to continue
				</p>

				<form onSubmit={loginHandler} className="space-y-5">
					<div>
						<label
							htmlFor="email"
							className="block text-sm font-medium text-gray-700 mb-1"
						>
							Email
						</label>
						<input
							type="email"
							id="email"
							name="email"
							placeholder="your@email.com"
							className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors"
						/>
					</div>

					<div>
						<label
							htmlFor="password"
							className="block text-sm font-medium text-gray-700 mb-1"
						>
							Password
						</label>
						<input
							type="password"
							id="password"
							name="password"
							placeholder="••••••••"
							className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors"
						/>
					</div>

					<button
						type="submit"
						className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg duration-200 cursor-pointer"
					>
						Login
					</button>

					<p className="text-center text-gray-600 text-sm mt-6">
						Don't have an account?{" "}
						<a
							href="/register"
							className="text-blue-500 font-semibold hover:underline"
						>
							Sign up
						</a>
					</p>
				</form>
			</div>
		</div>
	);
};

export default Login;
