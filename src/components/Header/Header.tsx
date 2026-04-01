import { useNavigate } from "react-router-dom";
import classes from "./header.module.css";
const Header = () => {
	const navigate = useNavigate();
	const handleClick = (path: string) => {
		navigate(path);
	};
	return (
		<nav className={classes?.header_container}>
			<div className={classes?.logo_box}>
				<img src="/logo.png" alt="logo" className={classes?.logo} />
				<span>Expense Tracker</span>
			</div>
			<ul className={classes?.nav_items}>
				<li className={classes?.nav_item}>
					<button onClick={() => handleClick("/dashboard")}>Dashboard</button>
				</li>
				<li className={classes?.nav_item}>
					<button onClick={() => handleClick("/sign-in")}>Get Started</button>
				</li>
			</ul>
		</nav>
	);
};

export default Header;
