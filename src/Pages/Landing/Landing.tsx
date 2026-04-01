import { useNavigate } from "react-router-dom";
import Header from "../../components/Header/Header";
import classes from "./landing.module.css";

const Landing = () => {
	const navigate = useNavigate();
	const handleGetStarted = () => navigate("/sign-in");
	return (
		<>
			<Header />
			<section className={classes?.landing_sec}>
				<h1 className={classes?.ld_title}>
					Manage Your Expenses <br />
					<span>Control Your Money</span>
				</h1>

				<p className={classes?.ld_caption}>start creating your budget and save ton of money</p>
				<button className={classes?.gs_btn} onClick={handleGetStarted}>
					Get Started
				</button>
			</section>
		</>
	);
};

export default Landing;
