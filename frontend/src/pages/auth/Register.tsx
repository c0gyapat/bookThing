import { useState } from "react";
import { apiClient } from "../../api/apiClient";

const Register = () => {
	const [formData, setFormData] = useState({
		firstName: "",
		lastName: "",
		email: "",
		password: "",
		passwordConfirm: "",
	});

	const [errors, setErrors] = useState({
		firstName: "",
		lastName: "",
		email: "",
		password: "",
		passwordConfirm: "",
	});

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));
		setErrors((prev) => ({
			...prev,
			[name]: "",
		}));
	};

	const validateForm = () => {
		const newErrors = {
			firstName: "",
			lastName: "",
			email: "",
			password: "",
			passwordConfirm: "",
		};
		let isValid = true;

		if (!formData.firstName.trim()) {
			newErrors.firstName = "First name is required";
			isValid = false;
		}

		if (!formData.lastName.trim()) {
			newErrors.lastName = "Last name is required";
			isValid = false;
		}

		if (!formData.email.trim()) {
			newErrors.email = "Email is required";
			isValid = false;
		} else if (!/\S+@\S+\.\S+/.test(formData.email)) {
			newErrors.email = "Email is invalid";
			isValid = false;
		}

		if (!formData.password) {
			newErrors.password = "Password is required";
			isValid = false;
		}

		if (formData.password !== formData.passwordConfirm) {
			newErrors.passwordConfirm = "Passwords do not match";
			isValid = false;
		}

		setErrors(newErrors);
		return isValid;
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (validateForm()) {
			const formData = new FormData(e.target as HTMLFormElement);
			apiClient
				.post("/auth/register", {
					firstName: formData.get("firstName"),
					lastName: formData.get("lastName"),
					email: formData.get("email"),
					password: formData.get("password"),
					passwordConfirm: formData.get("passwordConfirm"),
				})
				.then((response) => {
					console.log("Registration successful:", response.data);
				})
				.catch((error) => {
					console.error("Error registering user:", error);
				});
		}
	};

	return (
		<div className="min-h-screen flex items-center justify-center p-4">
			<div className="bg-white rounded-lg shadow-md p-8 w-full max-w-md">
				<h1 className="text-3xl font-bold text-gray-800 text-center mb-2">
					Create Account
				</h1>
				<p className="text-gray-600 text-center mb-8 text-sm">
					Sign up to get started
				</p>

				<form onSubmit={handleSubmit} className="space-y-5">
					<div>
						<label
							htmlFor="firstName"
							className="block text-sm font-medium text-gray-700 mb-1"
						>
							First Name
						</label>
						<input
							type="text"
							id="firstName"
							name="firstName"
							value={formData.firstName}
							onChange={handleChange}
							className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
								errors.firstName
									? "border-red-500 focus:ring-red-500"
									: "border-gray-300 focus:ring-blue-600 focus:border-blue-600"
							}`}
						/>
						{errors.firstName && (
							<p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
						)}
					</div>

					<div>
						<label
							htmlFor="lastName"
							className="block text-sm font-medium text-gray-700 mb-1"
						>
							Last Name
						</label>
						<input
							type="text"
							id="lastName"
							name="lastName"
							value={formData.lastName}
							onChange={handleChange}
							className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
								errors.lastName
									? "border-red-500 focus:ring-red-500"
									: "border-gray-300 focus:ring-blue-600 focus:border-blue-600"
							}`}
						/>
						{errors.lastName && (
							<p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
						)}
					</div>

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
							value={formData.email}
							onChange={handleChange}
							className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
								errors.email
									? "border-red-500 focus:ring-red-500"
									: "border-gray-300 focus:ring-blue-600 focus:border-blue-600"
							}`}
						/>
						{errors.email && (
							<p className="text-red-500 text-xs mt-1">{errors.email}</p>
						)}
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
							value={formData.password}
							onChange={handleChange}
							className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
								errors.password
									? "border-red-500 focus:ring-red-500"
									: "border-gray-300 focus:ring-blue-600 focus:border-blue-600"
							}`}
						/>
						{errors.password && (
							<p className="text-red-500 text-xs mt-1">{errors.password}</p>
						)}
					</div>

					<div>
						<label
							htmlFor="passwordConfirm"
							className="block text-sm font-medium text-gray-700 mb-1"
						>
							Confirm Password
						</label>
						<input
							type="password"
							id="passwordConfirm"
							name="passwordConfirm"
							value={formData.passwordConfirm}
							onChange={handleChange}
							className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
								errors.passwordConfirm
									? "border-red-500 focus:ring-red-500"
									: "border-gray-300 focus:ring-blue-600 focus:border-blue-600"
							}`}
						/>
						{errors.passwordConfirm && (
							<p className="text-red-500 text-xs mt-1">
								{errors.passwordConfirm}
							</p>
						)}
					</div>

					<button
						type="submit"
						className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg duration-200 cursor-pointer"
					>
						Register
					</button>

					<p className="text-center text-gray-600 text-sm mt-6">
						Already have an account?{" "}
						<a
							href="/login"
							className="text-blue-500 font-semibold hover:underline"
						>
							Sign in
						</a>
					</p>
				</form>
			</div>
		</div>
	);
};

export default Register;
