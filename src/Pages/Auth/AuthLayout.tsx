import { ReactNode } from "react";
import classes from "./auth.module.css";

const AuthLayout = ({ children }: { children: ReactNode }) => {
	return (
		<section className={classes?.signin_sec}>
			<div className={classes?.flex_left}>
				<img src="/login_img2.jpg" alt="login" />
				<div className={classes?.catchup_box}>
					<h1 className={classes?.heading}>
						Welcome to <span>Expense Tracker</span> 🦑
					</h1>
					<p className={classes?.caption}>
						Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eligendi nam dolorum aliquam,
						quibusdam aperiam voluptatum.
					</p>
				</div>
			</div>
			<div className={classes?.flex_right}>
				<div className={classes?.form_container}>
					{/* LOGO */}
					<div className={classes?.form_logo}>
						<img src="/logo.png" alt="logo" /> <span>Expense Tracker</span>
					</div>
					{children}
				</div>
			</div>
		</section>
	);
};

export default AuthLayout;
