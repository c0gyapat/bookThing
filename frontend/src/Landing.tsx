import Hero from "./components/Hero";
import LandingHotelList from "./components/LandingHotelList";

function Landing() {
	return (
		<div className="max-w-[70%] mx-auto">
			<Hero type="withText" />
			<LandingHotelList />
		</div>
	);
}

export default Landing;
