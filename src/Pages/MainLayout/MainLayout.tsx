import React from "react";
import NavBar from "./NavBar/NavBar";
import AmountTrackerCards from "../../components/dashboard/AmountTrackerCards/AmountTrackerCards";

const MainLayout = () => {
	return (
		<>
			<NavBar />
			<AmountTrackerCards />
		</>
	);
};

export default MainLayout;
