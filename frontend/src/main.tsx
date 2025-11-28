import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "react-hot-toast";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.tsx";
import App from "./Landing.tsx";
import "./main.css";
import Login from "./pages/auth/Login.tsx";
import Register from "./pages/auth/Register.tsx";
import BookingsPage from "./pages/BookingsPage.tsx";
import HotelPage from "./pages/HotelPage.tsx";
import HotelsPage from "./pages/HotelsPage.tsx";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<Navbar />
		<BrowserRouter>
			<Routes>
				<Route path="/*" element={<App />} />
				<Route path="/hotels/*" element={<HotelsPage />} />
				<Route path="/hotels/:id" element={<HotelPage />} />
				<Route path="/bookings" element={<BookingsPage />} />
				<Route path="/register" element={<Register />} />
				<Route path="/login" element={<Login />} />
			</Routes>
		</BrowserRouter>
		<Toaster />
	</StrictMode>
);
