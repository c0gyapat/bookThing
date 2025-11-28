import { useEffect, useState } from "react";
import { apiClient } from "../api/apiClient";
import type { User } from "../types/types";

const useGetUser = () => {
	const [user, setUser] = useState<User | null>(null);

	useEffect(() => {
		const fetchUser = async () => {
			try {
				const response = await apiClient.get("/auth/user", {
					headers: {
						Authorization: `Bearer ${localStorage.getItem("authToken")}`,
					},
				});
				setUser(response.data.user);
			} catch (error) {
				console.error("Error fetching user:", error);
			}
		};

		fetchUser();
	}, []);

	return user;
};

export default useGetUser;
